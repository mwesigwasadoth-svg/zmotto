<?php
declare(strict_types=1);

$cookieLifetime = 60 * 60 * 24 * 30;

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_samesite', 'Lax');
ini_set('session.gc_maxlifetime', (string)$cookieLifetime);

session_set_cookie_params([
    'lifetime' => $cookieLifetime,
    'path'     => '/',
    'httponly' => true,
    'samesite' => 'Lax',
    'secure'   => isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);
session_start();

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';

function jsonResponse(bool $success, string $message, array $data = []): void {
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $data));
    exit;
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '{}', true);
    return is_array($data) ? $data : [];
}

function normalizePhone(string $phone): string {
    $phone = preg_replace('/\D+/', '', $phone);
    if (str_starts_with($phone, '0')) $phone = '255' . substr($phone, 1);
    return $phone;
}

if ($action === 'register') {
    $body      = readJsonBody();
    $fullName  = trim($body['full_name'] ?? '');
    $email     = trim(strtolower($body['email'] ?? ''));
    $phone     = normalizePhone($body['phone'] ?? '');
    $password  = $body['password'] ?? '';
    $confirm   = $body['confirm_password'] ?? '';

    if ($fullName === '' || strlen($fullName) < 3) jsonResponse(false, 'Full name must be at least 3 characters');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) jsonResponse(false, 'Please enter a valid email address');
    if (strlen($password) < 8) jsonResponse(false, 'Password must be at least 8 characters');
    if ($password !== $confirm) jsonResponse(false, 'Passwords do not match');
    if ($phone !== '' && strlen($phone) < 9) jsonResponse(false, 'Please enter a valid phone number');
    if ($phone === '') $phone = null;

    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    if ($stmt->fetch()) jsonResponse(false, 'An account with this email already exists');

    if ($phone !== null) {
        $stmt = $pdo->prepare('SELECT id FROM users WHERE phone = :phone LIMIT 1');
        $stmt->execute(['phone' => $phone]);
        if ($stmt->fetch()) jsonResponse(false, 'An account with this phone number already exists');
    }

    try {
        $hash = password_hash($password, PASSWORD_BCRYPT);
        $stmt = $pdo->prepare('
            INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
            VALUES (:name, :email, :phone, :hash, \'explorer\', TRUE, TRUE)
            RETURNING id, full_name, email, phone, role
        ');
        $stmt->execute(['name' => $fullName, 'email' => $email, 'phone' => $phone, 'hash' => $hash]);
        $user = $stmt->fetch();

        session_regenerate_id(true);
        $_SESSION['user_id']    = (int)$user['id'];
        $_SESSION['user_name']  = $user['full_name'];
        $_SESSION['user_role']  = $user['role'];

        jsonResponse(true, 'Account created — welcome to Zmotto!', ['user' => $user]);
    } catch (PDOException $e) {
        jsonResponse(false, 'Registration failed — please try again');
    }
}

if ($action === 'login') {
    $body = readJsonBody();
    $email = trim(strtolower($body['email'] ?? ''));
    $password = $body['password'] ?? '';

    if ($email === '' || $password === '') jsonResponse(false, 'Email and password are required');

    $stmt = $pdo->prepare('SELECT id, full_name, email, phone, password_hash, role, is_active FROM users WHERE email = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) jsonResponse(false, 'Invalid email or password');
    if (!$user['is_active']) jsonResponse(false, 'Your account has been disabled. Contact the super admin.');

    session_regenerate_id(true);
    $_SESSION['user_id']    = (int)$user['id'];
    $_SESSION['user_name']  = $user['full_name'];
    $_SESSION['user_role']  = $user['role'];

    unset($user['password_hash']);
    jsonResponse(true, 'Login successful', ['user' => $user]);
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params["path"], $params["domain"],
            $params["secure"], $params["httponly"]
        );
    }
    session_destroy();
    jsonResponse(true, 'Logged out');
}

if ($action === 'me') {
    if (empty($_SESSION['user_id'])) jsonResponse(false, 'Not logged in');
    $stmt = $pdo->prepare('SELECT id, full_name, email, phone, role, is_active FROM users WHERE id = :id LIMIT 1');
    $stmt->execute(['id' => $_SESSION['user_id']]);
    $user = $stmt->fetch();
    if (!$user) jsonResponse(false, 'Session invalid');
    jsonResponse(true, 'OK', ['user' => $user]);
}

if ($action === 'phone_request') {
    $body = readJsonBody();
    $phone = normalizePhone($body['phone'] ?? '');
    if (strlen($phone) < 9) jsonResponse(false, 'Please enter a valid phone number');

    $code = (string)random_int(100000, 999999);
    $expiresAt = date('Y-m-d H:i:s', time() + 300);

    $pdo->prepare('UPDATE otp_codes SET used = TRUE WHERE phone = :phone AND used = FALSE')->execute(['phone' => $phone]);
    $pdo->prepare('INSERT INTO otp_codes (phone, code, expires_at) VALUES (:phone, :code, :expires)')
        ->execute(['phone' => $phone, 'code' => $code, 'expires' => $expiresAt]);

    $waText = "Zmotto verification code: {$code}. Valid for 5 minutes. Do not share.";
    $waLink = 'https://wa.me/' . $phone . '?text=' . urlencode($waText);

    jsonResponse(true, 'OTP generated — open WhatsApp to send it', [
        'phone' => $phone,
        'wa_link' => $waLink,
        'expires_in' => 300
    ]);
}

if ($action === 'phone_resend') {
    $body = readJsonBody();
    $phone = normalizePhone($body['phone'] ?? '');
    if (strlen($phone) < 9) jsonResponse(false, 'Please enter a valid phone number');

    $stmt = $pdo->prepare('SELECT created_at FROM otp_codes WHERE phone = :phone ORDER BY id DESC LIMIT 1');
    $stmt->execute(['phone' => $phone]);
    $last = $stmt->fetch();
    if ($last) {
        $lastTime = strtotime($last['created_at']);
        if (time() - $lastTime < 30) {
            jsonResponse(false, 'Please wait 30 seconds before requesting another OTP');
        }
    }

    $code = (string)random_int(100000, 999999);
    $expiresAt = date('Y-m-d H:i:s', time() + 300);

    $pdo->prepare('UPDATE otp_codes SET used = TRUE WHERE phone = :phone AND used = FALSE')->execute(['phone' => $phone]);
    $pdo->prepare('INSERT INTO otp_codes (phone, code, expires_at) VALUES (:phone, :code, :expires)')
        ->execute(['phone' => $phone, 'code' => $code, 'expires' => $expiresAt]);

    $waText = "Zmotto verification code: {$code}. Valid for 5 minutes. Do not share.";
    $waLink = 'https://wa.me/' . $phone . '?text=' . urlencode($waText);

    jsonResponse(true, 'New OTP generated — open WhatsApp', [
        'phone' => $phone,
        'wa_link' => $waLink,
        'expires_in' => 300
    ]);
}

if ($action === 'phone_verify') {
    $body = readJsonBody();
    $phone = normalizePhone($body['phone'] ?? '');
    $code  = trim($body['code'] ?? '');

    $stmt = $pdo->prepare('SELECT id FROM otp_codes WHERE phone = :phone AND code = :code AND used = FALSE AND expires_at > NOW() ORDER BY id DESC LIMIT 1');
    $stmt->execute(['phone' => $phone, 'code' => $code]);
    $otp = $stmt->fetch();
    if (!$otp) jsonResponse(false, 'Invalid or expired OTP');

    $pdo->prepare('UPDATE otp_codes SET used = TRUE WHERE id = :id')->execute(['id' => $otp['id']]);

    $stmt = $pdo->prepare('SELECT id, full_name, email, phone, role, is_active FROM users WHERE phone = :phone LIMIT 1');
    $stmt->execute(['phone' => $phone]);
    $user = $stmt->fetch();

    if (!$user) {
        $stmt = $pdo->prepare('INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified) VALUES (:name, :email, :phone, :hash, \'explorer\', TRUE, TRUE) RETURNING id, full_name, email, phone, role');
        $stmt->execute([
            'name'  => 'Phone User',
            'email' => $phone . '@phone.zmotto.local',
            'phone' => $phone,
            'hash'  => password_hash(bin2hex(random_bytes(8)), PASSWORD_BCRYPT),
        ]);
        $user = $stmt->fetch();
    }

    if (!$user['is_active']) jsonResponse(false, 'Your account has been disabled');

    session_regenerate_id(true);
    $_SESSION['user_id']   = (int)$user['id'];
    $_SESSION['user_name'] = $user['full_name'];
    $_SESSION['user_role'] = $user['role'];

    jsonResponse(true, 'Phone verified — welcome!', ['user' => $user]);
}

if ($action === 'google_login') {
    $body = readJsonBody();
    $idToken = $body['id_token'] ?? '';
    if ($idToken === '') jsonResponse(false, 'Missing Google token');

    $parts = explode('.', $idToken);
    if (count($parts) !== 3) jsonResponse(false, 'Invalid token format');

    $payloadJson = base64_decode(strtr($parts[1], '-_', '+/'));
    $payload = json_decode($payloadJson, true);
    if (!is_array($payload)) jsonResponse(false, 'Invalid token payload');

    $email = strtolower($payload['email'] ?? '');
    $name  = $payload['name'] ?? 'Google User';

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) jsonResponse(false, 'Google account has no valid email');

    $stmt = $pdo->prepare('SELECT id, full_name, email, phone, role, is_active FROM users WHERE email = :email LIMIT 1');
    $stmt->execute(['email' => $email]);
    $user = $stmt->fetch();

    if (!$user) {
        $hash = password_hash(bin2hex(random_bytes(12)), PASSWORD_BCRYPT);
        $stmt = $pdo->prepare('
            INSERT INTO users (full_name, email, password_hash, role, is_active, is_verified)
            VALUES (:name, :email, :hash, \'explorer\', TRUE, TRUE)
            RETURNING id, full_name, email, phone, role, is_active
        ');
        $stmt->execute(['name' => $name, 'email' => $email, 'hash' => $hash]);
        $user = $stmt->fetch();
    }

    if (!$user['is_active']) jsonResponse(false, 'Your account has been disabled');

    session_regenerate_id(true);
    $_SESSION['user_id']   = (int)$user['id'];
    $_SESSION['user_name'] = $user['full_name'];
    $_SESSION['user_role'] = $user['role'];

    jsonResponse(true, 'Google login successful', ['user' => $user]);
}

jsonResponse(false, 'Unknown action');
