<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/gh_upload.php';

$action = $_GET['action'] ?? '';

function jsonResponse(bool $success, string $message, array $data = []): void {
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $data));
    exit;
}

function requireAuth(): array {
    if (empty($_SESSION['user_id'])) jsonResponse(false, 'Authentication required');
    return ['id' => (int)$_SESSION['user_id'], 'role' => $_SESSION['user_role'] ?? 'explorer'];
}

function requireRole(array $allowed): array {
    $u = requireAuth();
    if (!in_array($u['role'], $allowed, true)) jsonResponse(false, 'Permission denied');
    return $u;
}

try {
    $pdo->exec('ALTER TABLE materials ADD COLUMN IF NOT EXISTS downloads INTEGER DEFAULT 0');
} catch (PDOException $e) {}

if ($action === 'list') {
    $user = requireAuth();
    $q        = trim($_GET['q'] ?? '');
    $category = trim($_GET['category'] ?? '');
    $course   = trim($_GET['course'] ?? '');
    $year     = trim($_GET['year'] ?? '');
    $status   = trim($_GET['status'] ?? '');

    $sql = 'SELECT m.*, u.full_name AS uploader_name, a.full_name AS approver_name
            FROM materials m
            LEFT JOIN users u ON u.id = m.uploaded_by
            LEFT JOIN users a ON a.id = m.approved_by
            WHERE 1=1';
    $params = [];

    if ($user['role'] === 'explorer') {
        $sql .= ' AND m.status = :approved';
        $params['approved'] = 'approved';
    } elseif ($status !== '' && in_array($status, ['pending','approved','rejected'], true)) {
        $sql .= ' AND m.status = :status';
        $params['status'] = $status;
    }

    if ($q !== '') {
        $sql .= ' AND (m.title ILIKE :q OR m.description ILIKE :q OR m.course_code ILIKE :q)';
        $params['q'] = '%' . $q . '%';
    }
    if ($category !== '' && in_array($category, ['past_paper','slide','ue_solved'], true)) {
        $sql .= ' AND m.category = :category';
        $params['category'] = $category;
    }
    if ($course !== '') {
        $sql .= ' AND m.course_code ILIKE :course';
        $params['course'] = '%' . $course . '%';
    }
    if ($year !== '' && ctype_digit($year)) {
        $sql .= ' AND m.year = :year';
        $params['year'] = (int)$year;
    }

    $sql .= ' ORDER BY m.created_at DESC LIMIT 200';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    jsonResponse(true, 'OK', ['materials' => $stmt->fetchAll()]);
}

if ($action === 'upload') {
    $user = requireRole(['admin', 'super_admin']);

    $title       = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $category    = trim($_POST['category'] ?? '');
    $course      = trim($_POST['course_code'] ?? '');
    $year        = trim($_POST['year'] ?? '');

    if ($title === '') jsonResponse(false, 'Title is required');
    if (!in_array($category, ['past_paper','slide','ue_solved'], true)) jsonResponse(false, 'Invalid category');
    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        $err = $_FILES['file']['error'] ?? 'no file';
        jsonResponse(false, 'File is required (error code: ' . $err . ')');
    }

    $allowedMimes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'image/jpeg', 'image/png', 'image/webp'
    ];
    $file = $_FILES['file'];
    $mime = mime_content_type($file['tmp_name']);
    if (!in_array($mime, $allowedMimes, true)) jsonResponse(false, 'File type not allowed');
    if ($file['size'] > 25 * 1024 * 1024) jsonResponse(false, 'File too large (max 25MB)');

    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $safeName = bin2hex(random_bytes(12)) . '.' . $ext;

    $gh = ghUpload($file['tmp_name'], $safeName, $mime);
    if (!$gh['success']) jsonResponse(false, $gh['message']);

    $stmt = $pdo->prepare('
        INSERT INTO materials (title, description, category, course_code, year, file_path, file_name, file_size, mime_type, uploaded_by, status)
        VALUES (:title, :desc, :cat, :course, :year, :path, :fname, :size, :mime, :uid, \'pending\')
        RETURNING *
    ');
    $stmt->execute([
        'title'  => $title,
        'desc'   => $description,
        'cat'    => $category,
        'course' => $course,
        'year'   => ($year !== '' && ctype_digit($year)) ? (int)$year : null,
        'path'   => $gh['url'],
        'fname'  => $file['name'],
        'size'   => $file['size'],
        'mime'   => $mime,
        'uid'    => $user['id'],
    ]);

    jsonResponse(true, 'Uploaded to GitHub — pending approval', ['material' => $stmt->fetch()]);
}

if ($action === 'update') {
    $user = requireRole(['admin', 'super_admin']);
    $body = json_decode(file_get_contents('php://input') ?: '{}', true);
    $id = (int)($body['id'] ?? 0);
    if ($id <= 0) jsonResponse(false, 'Invalid material id');

    $stmt = $pdo->prepare('SELECT * FROM materials WHERE id = :id LIMIT 1');
    $stmt->execute(['id' => $id]);
    $mat = $stmt->fetch();
    if (!$mat) jsonResponse(false, 'Material not found');

    if ($user['role'] !== 'super_admin' && (int)$mat['uploaded_by'] !== $user['id']) {
        jsonResponse(false, 'You can only edit materials you uploaded');
    }

    $title = trim($body['title'] ?? $mat['title']);
    $desc  = trim($body['description'] ?? $mat['description']);
    $cat   = $body['category'] ?? $mat['category'];
    $course = trim($body['course_code'] ?? $mat['course_code']);
    $year  = $body['year'] ?? $mat['year'];

    if ($title === '') jsonResponse(false, 'Title required');
    if (!in_array($cat, ['past_paper','slide','ue_solved'], true)) jsonResponse(false, 'Invalid category');

    $stmt = $pdo->prepare('
        UPDATE materials
        SET title=:title, description=:desc, category=:cat, course_code=:course, year=:year,
            status=\'pending\', approved_by=NULL, approved_at=NULL, updated_at=NOW()
        WHERE id=:id RETURNING *
    ');
    $stmt->execute([
        'title' => $title, 'desc' => $desc, 'cat' => $cat,
        'course' => $course, 'year' => ($year !== '' && $year !== null) ? (int)$year : null,
        'id' => $id
    ]);

    jsonResponse(true, 'Updated — re-submitted for approval', ['material' => $stmt->fetch()]);
}

if ($action === 'delete') {
    $user = requireRole(['admin', 'super_admin']);
    $body = json_decode(file_get_contents('php://input') ?: '{}', true);
    $id = (int)($body['id'] ?? 0);
    if ($id <= 0) jsonResponse(false, 'Invalid material id');

    $stmt = $pdo->prepare('SELECT * FROM materials WHERE id = :id LIMIT 1');
    $stmt->execute(['id' => $id]);
    $mat = $stmt->fetch();
    if (!$mat) jsonResponse(false, 'Material not found');

    if ($user['role'] !== 'super_admin' && (int)$mat['uploaded_by'] !== $user['id']) {
        jsonResponse(false, 'You can only delete materials you uploaded');
    }

    if (strpos($mat['file_path'], 'raw.githubusercontent.com') !== false) {
        $filename = basename($mat['file_path']);
        ghDelete($filename);
    } else {
        $full = __DIR__ . '/../' . $mat['file_path'];
        if (is_file($full)) @unlink($full);
    }

    $pdo->prepare('DELETE FROM materials WHERE id = :id')->execute(['id' => $id]);
    jsonResponse(true, 'Material deleted');
}

if ($action === 'download') {
    $user = requireAuth();
    $id = (int)($_GET['id'] ?? 0);
    if ($id <= 0) jsonResponse(false, 'Invalid material id');

    try {
        $pdo->prepare('UPDATE materials SET downloads = COALESCE(downloads, 0) + 1 WHERE id = :id')
            ->execute(['id' => $id]);
    } catch (PDOException $e) {}

    jsonResponse(true, 'Download counted');
}

jsonResponse(false, 'Unknown action');
