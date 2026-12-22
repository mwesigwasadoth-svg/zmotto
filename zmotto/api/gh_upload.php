<?php
declare(strict_types=1);

function ghUpload(string $localPath, string $filename, string $contentType): array {
    $token  = getenv('GH_TOKEN') ?: '';
    $repo   = getenv('GH_REPO') ?: '';
    $branch = getenv('GH_BRANCH') ?: 'main';
    $folder = getenv('GH_UPLOAD_PATH') ?: 'uploads';

    if (!$token || !$repo) {
        return ['success' => false, 'message' => 'GitHub credentials missing'];
    }

    $content = base64_encode(file_get_contents($localPath));
    $path = $folder . '/' . $filename;
    $url = "https://api.github.com/repos/{$repo}/contents/{$path}";

    $payload = json_encode([
        'message' => 'Upload ' . $filename,
        'content' => $content,
        'branch'  => $branch,
    ]);

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 30);
    curl_setopt($ch, CURLOPT_TIMEOUT, 180);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: token ' . $token,
        'Accept: application/vnd.github.v3+json',
        'User-Agent: Zmotto-App',
        'Content-Type: application/json',
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode < 200 || $httpCode >= 300) {
        return ['success' => false, 'message' => "GitHub upload failed ($httpCode): $response"];
    }

    $publicUrl = 'https://raw.githubusercontent.com/' . $repo . '/' . $branch . '/' . $path;
    return ['success' => true, 'url' => $publicUrl];
}

function ghDelete(string $filename): array {
    $token  = getenv('GH_TOKEN') ?: '';
    $repo   = getenv('GH_REPO') ?: '';
    $branch = getenv('GH_BRANCH') ?: 'main';
    $folder = getenv('GH_UPLOAD_PATH') ?: 'uploads';

    if (!$token || !$repo) {
        return ['success' => false, 'message' => 'GitHub credentials missing'];
    }

    $path = $folder . '/' . $filename;
    $url = "https://api.github.com/repos/{$repo}/contents/{$path}";

    $ch = curl_init($url . "?ref={$branch}");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 60);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: token ' . $token,
        'Accept: application/vnd.github.v3+json',
        'User-Agent: Zmotto-App',
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode !== 200) {
        return ['success' => false, 'message' => 'File not found in GitHub'];
    }

    $data = json_decode($response, true);
    $sha = $data['sha'] ?? '';
    if (!$sha) return ['success' => false, 'message' => 'SHA not found'];

    $payload = json_encode([
        'message' => 'Delete ' . $filename,
        'sha'     => $sha,
        'branch'  => $branch,
    ]);

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 60);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: token ' . $token,
        'Accept: application/vnd.github.v3+json',
        'User-Agent: Zmotto-App',
        'Content-Type: application/json',
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 300) return ['success' => true];
    return ['success' => false, 'message' => "GitHub delete failed ($httpCode)"];
}
