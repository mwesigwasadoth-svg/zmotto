<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) session_start();
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';

function jsonResponse(bool $success, string $message, array $data = []): void {
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $data));
    exit;
}

function requireSuperAdmin(): array {
    if (empty($_SESSION['user_id']) || ($_SESSION['user_role'] ?? '') !== 'super_admin') {
        jsonResponse(false, 'Super admin access required');
    }
    return ['id' => (int)$_SESSION['user_id'], 'role' => 'super_admin'];
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '{}', true);
    return is_array($data) ? $data : [];
}

try {
    $pdo->exec('ALTER TABLE materials ADD COLUMN IF NOT EXISTS downloads INTEGER DEFAULT 0');
} catch (PDOException $e) {}

if ($action === 'stats') {
    requireSuperAdmin();

    $downloads = 0;
    try {
        $downloads = (int)$pdo->query('SELECT COALESCE(SUM(downloads), 0) FROM materials')->fetchColumn();
    } catch (PDOException $e) {
        $downloads = 0;
    }

    $stats = [
        'users'        => (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
        'active_users' => (int)$pdo->query('SELECT COUNT(*) FROM users WHERE is_active = TRUE')->fetchColumn(),
        'admins'       => (int)$pdo->query("SELECT COUNT(*) FROM users WHERE role='admin'")->fetchColumn(),
        'explorers'    => (int)$pdo->query("SELECT COUNT(*) FROM users WHERE role='explorer'")->fetchColumn(),
        'materials'    => (int)$pdo->query('SELECT COUNT(*) FROM materials')->fetchColumn(),
        'pending'      => (int)$pdo->query("SELECT COUNT(*) FROM materials WHERE status='pending'")->fetchColumn(),
        'approved'     => (int)$pdo->query("SELECT COUNT(*) FROM materials WHERE status='approved'")->fetchColumn(),
        'rejected'     => (int)$pdo->query("SELECT COUNT(*) FROM materials WHERE status='rejected'")->fetchColumn(),
        'downloads'    => $downloads,
    ];
    jsonResponse(true, 'OK', ['stats' => $stats]);
}

if ($action === 'users') {
    requireSuperAdmin();
    $stmt = $pdo->query('SELECT id, full_name, email, phone, role, is_active, created_at FROM users ORDER BY id ASC');
    jsonResponse(true, 'OK', ['users' => $stmt->fetchAll()]);
}

if ($action === 'create_admin') {
    requireSuperAdmin();
    $body = readJsonBody();
    $name  = trim($body['full_name'] ?? '');
    $email = trim(strtolower($body['email'] ?? ''));
    $phone = preg_replace('/\D+/', '', $body['phone'] ?? '');
    $pass  = $body['password'] ?? '';

    if (strlen($name) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($pass) < 8) {
        jsonResponse(false, 'Name (3+), valid email, and password (8+) required');
    }

    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = :e LIMIT 1');
    $stmt->execute(['e' => $email]);
    if ($stmt->fetch()) jsonResponse(false, 'Email already exists');

    $stmt = $pdo->prepare('INSERT INTO users (full_name, email, phone, password_hash, role, is_active, is_verified)
                           VALUES (:n, :e, :p, :h, \'admin\', TRUE, TRUE) RETURNING id, full_name, email, role');
    $stmt->execute([
        'n' => $name, 'e' => $email,
        'p' => $phone !== '' ? $phone : null,
        'h' => password_hash($pass, PASSWORD_BCRYPT),
    ]);
    jsonResponse(true, 'Admin created', ['user' => $stmt->fetch()]);
}

if ($action === 'toggle_user') {
    requireSuperAdmin();
    $body = readJsonBody();
    $id = (int)($body['id'] ?? 0);
    if ($id <= 0) jsonResponse(false, 'Invalid user');
    if ($id === (int)$_SESSION['user_id']) jsonResponse(false, 'You cannot disable yourself');

    $stmt = $pdo->prepare('UPDATE users SET is_active = NOT is_active, updated_at = NOW() WHERE id = :id RETURNING id, is_active');
    $stmt->execute(['id' => $id]);
    jsonResponse(true, 'User status updated', ['user' => $stmt->fetch()]);
}

if ($action === 'set_role') {
    requireSuperAdmin();
    $body = readJsonBody();
    $id = (int)($body['id'] ?? 0);
    $role = $body['role'] ?? '';

    if (!in_array($role, ['admin','explorer'], true)) jsonResponse(false, 'Role must be admin or explorer');
    if ($id === (int)$_SESSION['user_id']) jsonResponse(false, 'You cannot change your own role');

    $stmt = $pdo->prepare('UPDATE users SET role = :r, updated_at = NOW() WHERE id = :id RETURNING id, role');
    $stmt->execute(['r' => $role, 'id' => $id]);
    jsonResponse(true, 'Role updated', ['user' => $stmt->fetch()]);
}

if ($action === 'review_material') {
    requireSuperAdmin();
    $body = readJsonBody();
    $id = (int)($body['id'] ?? 0);
    $decision = $body['decision'] ?? '';
    if (!in_array($decision, ['approved','rejected'], true)) jsonResponse(false, 'Invalid decision');

    $stmt = $pdo->prepare('UPDATE materials SET status = :s, approved_by = :by, approved_at = NOW(), updated_at = NOW() WHERE id = :id RETURNING *');
    $stmt->execute(['s' => $decision, 'by' => $_SESSION['user_id'], 'id' => $id]);
    $mat = $stmt->fetch();
    if (!$mat) jsonResponse(false, 'Material not found');
    jsonResponse(true, "Material $decision", ['material' => $mat]);
}

jsonResponse(false, 'Unknown action');
