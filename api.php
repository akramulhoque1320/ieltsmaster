<?php
// Saves progress for the login. One small file per person, kept outside the website folder so no link can open it.
// GET  api.php?u=<64 hex>  or ?taken=<64 hex>      -> record or null, X-Tag header names its version
// POST same address, body = base64 of the JSON     -> saved only if X-If-Tag still names the version on the server
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex');
function stop($code, $msg) { http_response_code($code); echo json_encode(['error' => $msg]); exit; }

// POST ?open=<hash of username>, body { u, n }     -> { c: code } or { id } when the name fits the username, else null
// POST ?keep=<hash of username>, body { u, n, id } -> remembers name + record of a portal that has no line in codes.csv
$kind = 'u'; foreach (['taken', 'open', 'keep'] as $k) if (isset($_GET[$k])) $kind = $k;
$id = $_GET[$kind] ?? '';
if (!is_string($id) || !preg_match('/^[0-9a-f]{64}$/D', $id)) stop(400, 'bad id');

$at = strpos(str_replace('\\', '/', __DIR__) . '/', '/public_html/');
$root = ($at === false ? dirname(__DIR__) : substr(__DIR__, 0, $at)) . '/ieltsmaster-data';
$dir = $kind === 'open' ? 'keep' : $kind;
if (!is_dir("$root/$dir") && !@mkdir("$root/$dir", 0700, true) && !is_dir("$root/$dir")) stop(500, 'no storage');
$file = "$root/$dir/$id.json";
$tagOf = fn($t) => $t === null ? 'none' : md5($t);

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'GET' && $method !== 'POST') stop(405, 'method');
$lock = fopen("$root/lock", 'c');
if (!$lock || !flock($lock, LOCK_EX)) stop(500, 'lock');
$now = is_file($file) ? file_get_contents($file) : null;
if ($now === false) stop(500, 'read');
// how often one address may do something in a day
function limit($what, $max) { global $root;
  $day = "$root/$what-" . gmdate('Y-m-d') . '.json';
  $n = is_file($day) ? (json_decode(file_get_contents($day), true) ?: []) : [];
  $ip = md5($_SERVER['REMOTE_ADDR'] ?? '');
  if (($n[$ip] ?? 0) >= $max) stop(429, 'too many');
  if (!is_file($day)) foreach (glob("$root/$what-*.json") as $old) @unlink($old);
  $n[$ip] = ($n[$ip] ?? 0) + 1; file_put_contents($day, json_encode($n));
}
if ($method === 'GET') { if ($kind === 'open' || $kind === 'keep') stop(405, 'method'); if ($now === null && $kind === 'u') limit('miss', 200);   // wrong codes: no guessing through all of them
  header('X-Tag: ' . $tagOf($now)); echo $now ?? 'null'; exit; }

$body = base64_decode(file_get_contents('php://input', false, null, 0, 900000), true);
if ($body === false || strlen($body) > 600000) stop(413, 'size');
$row = json_decode($body, true);
$tidy = fn($s) => mb_strtolower(trim(preg_replace('/\s+/u', ' ', ltrim(mb_substr(preg_replace('/[\x00-\x1f]/', ' ', $s), 0, 40), ' =+-@'))));
if ($kind === 'open' || $kind === 'keep') {
  if (!is_array($row) || !is_string($row['u'] ?? null) || !is_string($row['n'] ?? null) || $tidy($row['n']) === '' || hash('sha256', 'vocab20:' . $row['u']) !== $id) stop(400, 'bad data');
  $line = null;
  if (is_file("$root/codes.csv") && $csv = fopen("$root/codes.csv", 'r')) { while ($x = fgetcsv($csv, null, ',', '"', '')) if (($x[0] ?? '') === $row['u']) { $line = $x; break; } fclose($csv); }
  $old = $now === null ? null : json_decode($now, true);
  if ($kind === 'keep') {
    if ($line || $old) { echo 'true'; exit; }
    if (!is_string($row['id'] ?? null) || !preg_match('/^[0-9a-f]{64}$/D', $row['id']) || !is_file("$root/u/{$row['id']}.json") || !is_file("$root/taken/$id.json")) stop(400, 'bad data');
    if (!file_put_contents($file, json_encode(['n' => $row['n'], 'id' => $row['id']]))) stop(500, 'write');
    echo 'true'; exit;
  }
  if ($line && $tidy($line[1]) === $tidy($row['n'])) { echo json_encode(['c' => $line[2]]); exit; }
  if (!$line && $old && $tidy($old['n']) === $tidy($row['n'])) { echo json_encode(['id' => $old['id']]); exit; }
  limit('miss', 200); echo 'null'; exit;
}
if ($kind === 'taken' ? !(is_array($row) && is_string($row['u'] ?? null) && is_string($row['n'] ?? null) && preg_match('/^\d{6}$/D', $row['c'] ?? '') && preg_match('/^[a-z0-9_.-]{4,24}$/D', $row['u']) && hash('sha256', 'vocab20:' . $row['u']) === $id) : !(is_array($row) && count($row) === 2 && is_string($row['d'] ?? null) && is_int($row['t'] ?? null) && is_array(json_decode($row['d'], true)))) stop(400, 'bad data');
if (($_SERVER['HTTP_X_IF_TAG'] ?? '') !== $tagOf($now)) { header('X-Tag: ' . $tagOf($now)); stop(412, 'changed'); }
if ($now === null) {                   // new records per address per day are limited, so the disk cannot be filled
  limit('new', 400);
}
if ($kind === 'taken') {               // codes.csv is for the owner of the site: open it in the File Manager when somebody lost the code
  $name = ltrim(mb_substr(preg_replace('/[\x00-\x1f]/', ' ', $row['n']), 0, 40), " =+-@");
  $csv = fopen("$root/codes.csv", 'a'); if (!$csv) stop(500, 'write');
  fputcsv($csv, [$row['u'], $name, $row['c'], gmdate('Y-m-d')], ',', '"', ''); fclose($csv);
  $body = 'true';                      // the public answer never holds the code
}
if (file_put_contents("$file.tmp", $body) !== strlen($body) || !rename("$file.tmp", $file)) stop(500, 'write');
header('X-Tag: ' . $tagOf($body));
echo 'true';
