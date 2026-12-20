<?php
declare(strict_types=1);

$DATABASE_URL = getenv('DATABASE_URL');

if ($DATABASE_URL) {
    $url = parse_url($DATABASE_URL);
    $DB_HOST = $url['host'] ?? '127.0.0.1';
    $DB_PORT = $url['port'] ?? '5432';
    $DB_USER = $url['user'] ?? 'postgres';
    $DB_PASS = $url['pass'] ?? '';
    $DB_NAME = ltrim($url['path'] ?? '/railway', '/');
} else {
    $DB_HOST = getenv('DB_HOST') ?: '127.0.0.1';
    $DB_PORT = getenv('DB_PORT') ?: '5432';
    $DB_NAME = getenv('DB_NAME') ?: 'zmotto';
    $DB_USER = getenv('DB_USER') ?: 'postgres';
    $DB_PASS = getenv('DB_PASS') ?: 'postgres';
}

try {
    $dsn = "pgsql:host={$DB_HOST};port={$DB_PORT};dbname={$DB_NAME}";
    $pdo = new PDO($dsn, $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}
