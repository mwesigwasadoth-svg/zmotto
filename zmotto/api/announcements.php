<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';

function jsonResponse(bool $success, string $message, array $data = []): void {
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $data));
    exit;
}

function requireAuth(): array {
    if (empty($_SESSION['user_id'])) jsonResponse(false, 'Authentication required');
    return ['id' => (int)$_SESSION['user_id'], 'role' => $_SESSION['user_role'] ?? 'explorer'];
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '{}', true);
    return is_array($data) ? $data : [];
}

try {
    $pdo->exec('
        CREATE TABLE IF NOT EXISTS announcements (
            id          SERIAL PRIMARY KEY,
            title       VARCHAR(200) NOT NULL,
            message     TEXT NOT NULL,
            created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at  TIMESTAMPTZ DEFAULT NOW()
        )
    ');
} catch (PDOException $e) {}

if ($action === 'list') {
    requireAuth();
    $stmt = $pdo->query('
        SELECT a.*, u.full_name AS author_name
        FROM announcements a
        LEFT JOIN users u ON u.id = a.created_by
        ORDER BY a.created_at DESC
        LIMIT 100
    ');
    jsonResponse(true, 'OK', ['announcements' => $stmt->fetchAll()]);
}

if ($action === 'create') {
    $user = requireAuth();
    if ($user['role'] !== 'super_admin') jsonResponse(false, 'Super admin only');

    $body = readJsonBody();
    $title = trim($body['title'] ?? '');
    $message = trim($body['message'] ?? '');

    if ($title === '' || strlen($title) < 3) jsonResponse(false, 'Title must be at least 3 characters');
    if ($message === '') jsonResponse(false, 'Message is required');

    $stmt = $pdo->prepare('
        INSERT INTO announcements (title, message, created_by)
        VALUES (:title, :message, :by)
        RETURNING *
    ');
    $stmt->execute([
        'title' => $title,
        'message' => $message,
        'by' => $user['id']
    ]);

    jsonResponse(true, 'Announcement published', ['announcement' => $stmt->fetch()]);
}

if ($action === 'delete') {
    $user = requireAuth();
    if ($user['role'] !== 'super_admin') jsonResponse(false, 'Super admin only');

    $body = readJsonBody();
    $id = (int)($body['id'] ?? 0);
    if ($id <= 0) jsonResponse(false, 'Invalid announcement id');

    $pdo->prepare('DELETE FROM announcements WHERE id = :id')->execute(['id' => $id]);
    jsonResponse(true, 'Announcement deleted');
}

jsonResponse(false, 'Unknown action');
