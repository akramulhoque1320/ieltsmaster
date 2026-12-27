<?php
// Reminders for the routine. A device leaves its push address and the times; this sends an empty push when a time comes,
// and the phone shows its own words. Nothing about the person or the plan is kept here.
// GET ?key -> { key, ran: seconds since the clock (cron) last came } | GET ?run or from cron -> sends what is due
// POST base64 JSON: ?sub { e, z, s: { "04:15": "012346" } } | ?off { e } | ?test { e }
header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store, private'); header('X-Robots-Tag: noindex');
function stop($code, $msg) { http_response_code($code); echo json_encode(['error' => $msg]); exit; }
$at = strpos(str_replace('\\', '/', __DIR__) . '/', '/public_html/');
$root = ($at === false ? dirname(__DIR__) : substr(__DIR__, 0, $at)) . '/ieltsmaster-data';
if (!is_dir("$root/push") && !@mkdir("$root/push", 0700, true) && !is_dir("$root/push")) stop(500, 'no storage');
$b64u = fn($s) => rtrim(strtr(base64_encode($s), '+/', '-_'), '=');

// the key of this site for push services, made once and kept outside the website
function siteKey($root) {
  $f = "$root/vapid.pem";
  if (!is_file($f)) { $k = openssl_pkey_new(['private_key_type' => OPENSSL_KEYTYPE_EC, 'curve_name' => 'prime256v1']); if (!$k || !openssl_pkey_export($k, $pem) || !file_put_contents("$f.tmp", $pem)) stop(500, 'key'); chmod("$f.tmp", 0600); rename("$f.tmp", $f); }
  $k = openssl_pkey_get_private(file_get_contents($f)); if (!$k) stop(500, 'key');
  $d = openssl_pkey_get_details($k)['ec']; return [$k, "\x04" . str_pad($d['x'], 32, "\0", STR_PAD_LEFT) . str_pad($d['y'], 32, "\0", STR_PAD_LEFT)];
}
// only the real push services, so nobody can make this server call other addresses
$okPlace = function ($e) { $u = is_string($e) && strlen($e) < 1000 ? parse_url($e) : null;
  return $u && ($u['scheme'] ?? '') === 'https' && !isset($u['port']) && !isset($u['user']) && preg_match('/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/D', $u['host'] ?? ''); };
function send($root, $e, $b64u) {
  [$k, $pub] = siteKey($root); $u = parse_url($e);
  $t = $b64u('{"typ":"JWT","alg":"ES256"}') . '.' . $b64u(json_encode(['aud' => "https://{$u['host']}", 'exp' => time() + 43200, 'sub' => 'https://ielts.wonderkdc.com'], JSON_UNESCAPED_SLASHES));
  openssl_sign($t, $der, $k, OPENSSL_ALGO_SHA256); $o = 3; $sig = '';      // DER -> two numbers of 32 bytes
  foreach ([0, 1] as $_) { $n = ord($der[$o]); $sig .= str_pad(ltrim(substr($der, $o + 1, $n), "\0"), 32, "\0", STR_PAD_LEFT); $o += $n + 2; }
  $c = curl_init($e); curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => '', CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_HTTPHEADER => ["Authorization: vapid t=$t." . $b64u($sig) . ', k=' . $b64u($pub), 'TTL: 1800', 'Urgency: high', 'Content-Length: 0']]);
  curl_exec($c); $r = curl_getinfo($c, CURLINFO_RESPONSE_CODE); curl_close($c); return $r;
}
$lock = fopen("$root/push/lock", 'c'); if (!$lock || !flock($lock, LOCK_EX)) stop(500, 'lock');

if (PHP_SAPI === 'cli' || isset($_GET['run'])) {
  $f = "$root/push/ran"; if (PHP_SAPI !== 'cli' && is_file($f) && time() - filemtime($f) < 25) { echo '"soon"'; exit; }
  touch($f); $sent = 0;
  foreach (glob("$root/push/*.json") as $file) {
    $s = json_decode(file_get_contents($file), true); if (!$s) continue;
    $now = new DateTime('now', new DateTimeZone($s['z'])); $min = $now->format('G') * 60 + (int) $now->format('i'); $day = $now->format('Y-m-d'); $due = false;
    foreach ($s['s'] as $t => $days) { $late = $min - ((int) substr($t, 0, 2) * 60 + (int) substr($t, 3));
      if ($late >= 0 && $late < 15 && strpos($days, $now->format('w')) !== false && ($s['l'][$t] ?? '') !== $day) { $s['l'][$t] = $day; $due = true; } }
    if (!$due) continue;
    $r = send($root, $s['e'], $b64u); if ($r === 404 || $r === 410) { unlink($file); continue; }   // the device is gone
    if ($r >= 200 && $r < 300) { $sent++; file_put_contents($file, json_encode($s)); }              // otherwise tried again next minute
  }
  echo json_encode(['sent' => $sent]); exit;
}
if ($_SERVER['REQUEST_METHOD'] === 'GET') { if (!isset($_GET['key'])) stop(400, 'bad'); $f = "$root/push/ran"; echo json_encode(['key' => $b64u(siteKey($root)[1]), 'ran' => is_file($f) ? time() - filemtime($f) : null]); exit; }
$body = base64_decode(file_get_contents('php://input', false, null, 0, 20000), true); $x = $body === false ? null : json_decode($body, true);
if (!is_array($x) || !$okPlace($x['e'] ?? null)) stop(400, 'bad data');
$file = "$root/push/" . hash('sha256', $x['e']) . '.json';
if (isset($_GET['off'])) { if (is_file($file)) unlink($file); echo 'true'; exit; }
if (isset($_GET['test'])) { if (!is_file($file)) stop(404, 'unknown');
  $s = json_decode(file_get_contents($file), true); if (time() - ($s['t'] ?? 0) < 5) stop(429, 'soon'); $s['t'] = time(); file_put_contents($file, json_encode($s));
  $r = send($root, $s['e'], $b64u); if ($r === 404 || $r === 410) unlink($file); echo $r >= 200 && $r < 300 ? 'true' : json_encode(['push' => $r]); exit; }
if (!isset($_GET['sub'])) stop(400, 'bad');
if (!is_string($x['z'] ?? null) || !in_array($x['z'], timezone_identifiers_list(DateTimeZone::ALL_WITH_BC), true)) $x['z'] = 'Asia/Dhaka';
if (!is_array($x['s'] ?? null) || count($x['s']) > 60) stop(400, 'bad data');
foreach ($x['s'] as $t => $d) if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D', (string) $t) || !is_string($d) || !preg_match('/^[0-6]{1,7}$/D', $d)) stop(400, 'bad data');
$old = is_file($file) ? json_decode(file_get_contents($file), true) : null;
if (!$old && count(glob("$root/push/*.json")) >= 60) stop(429, 'full');
if (!file_put_contents($file, json_encode(['e' => $x['e'], 'z' => $x['z'], 's' => $x['s'], 'l' => $old['l'] ?? (object) []]))) stop(500, 'write');
echo 'true';
