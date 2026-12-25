<?php
// Saves progress for the login. One small file per person, kept outside the website folder so no link can open it.
// GET  api.php?u=<64 hex>  or ?taken=<64 hex>      -> record or null, X-Tag header names its version
// POST same address, body = base64 of the JSON     -> saved only if X-If-Tag still names the version on the server
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex');
function stop($code, $msg) { http_response_code($code); echo json_encode(['error' => $msg]); exit; }

$kind = isset($_GET['taken']) ? 'taken' : 'u';
$id = $_GET[$kind] ?? '';
if (!is_string($id) || !preg_match('/^[0-9a-f]{64}$/D', $id)) stop(400, 'bad id');

$at = strpos(str_replace('\\', '/', __DIR__) . '/', '/public_html/');
$root = ($at === false ? dirname(__DIR__) : substr(__DIR__, 0, $at)) . '/ieltsmaster-data';
if (!is_dir("$root/$kind") && !@mkdir("$root/$kind", 0700, true) && !is_dir("$root/$kind")) stop(500, 'no storage');
$file = "$root/$kind/$id.json";
$tagOf = fn($t) => $t === null ? 'none' : md5($t);

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'GET' && $method !== 'POST') stop(405, 'method');
$lock = fopen("$root/lock", 'c');
if (!$lock || !flock($lock, $method === 'GET' ? LOCK_SH : LOCK_EX)) stop(500, 'lock');
$now = is_file($file) ? file_get_contents($file) : null;
if ($now === false) stop(500, 'read');
if ($method === 'GET') { header('X-Tag: ' . $tagOf($now)); echo $now ?? 'null'; exit; }

$body = base64_decode(file_get_contents('php://input', false, null, 0, 900000), true);
if ($body === false || strlen($body) > 600000) stop(413, 'size');
$row = json_decode($body, true);
if ($kind === 'taken' ? $row !== true : !(is_array($row) && count($row) === 2 && is_string($row['d'] ?? null) && is_int($row['t'] ?? null) && is_array(json_decode($row['d'], true)))) stop(400, 'bad data');
if (($_SERVER['HTTP_X_IF_TAG'] ?? '') !== $tagOf($now)) { header('X-Tag: ' . $tagOf($now)); stop(412, 'changed'); }
if ($now === null) {                   // new records per address per day are limited, so the disk cannot be filled
  $day = "$root/new-" . gmdate('Y-m-d') . '.json';
  $n = is_file($day) ? json_decode(file_get_contents($day), true) : [];
  $ip = md5($_SERVER['REMOTE_ADDR'] ?? '');
  if (($n[$ip] ?? 0) >= 400) stop(429, 'too many');
  $n[$ip] = ($n[$ip] ?? 0) + 1;
  if (!is_file($day)) foreach (glob("$root/new-*.json") as $old) @unlink($old);
  file_put_contents($day, json_encode($n));
}
if (file_put_contents("$file.tmp", $body) !== strlen($body) || !rename("$file.tmp", $file)) stop(500, 'write');
header('X-Tag: ' . $tagOf($body));
echo 'true';
