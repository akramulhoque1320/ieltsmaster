<?php
// The vocab game: one small file per game, kept outside the website folder. The clock and the marks live here, never in a browser.
// POST game.php?do=new            { n, info, qs }     -> { k: key, t: token }     the maker of the game is its host
// POST game.php?do=join&k=KEY     { n }               -> { k, t }
// POST game.php?do=start&k=KEY                        host only
// POST game.php?do=stop&k=KEY                         host only: the game ends now, the marks so far are the result
// POST game.php?do=again&k=KEY    { info, qs }        host only: same key, same players, new questions
// POST game.php?do=ans&k=KEY      { i, a }            answer a (0-3) to question i
// POST game.php?do=leave&k=KEY                        goes out; the score stays, the next GET with the token comes back in
// GET  game.php?k=KEY                                 what is on the screen now. The token goes in the X-Token header
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Robots-Tag: noindex');
const ASK = 15000, LATE = 600, SHOW = 6500, READY = 5000, GAP = 3000, AWAY = 8000, MOST = 40, MARK = 5;   // milliseconds, players, points for one question: + right, - wrong, 0 no answer
function stop($code, $msg) { http_response_code($code); echo json_encode(['error' => $msg]); exit; }

$at = strpos(str_replace('\\', '/', __DIR__) . '/', '/public_html/');
$root = ($at === false ? dirname(__DIR__) : substr(__DIR__, 0, $at)) . '/ieltsmaster-data';
$dir = "$root/game";
if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) stop(500, 'no storage');
$now = (int) (microtime(true) * 1000);
function limit($what, $max) { global $root;   // how often one address may do something in a day
  $f = fopen("$root/$what-" . gmdate('Y-m-d') . '.json', 'c+'); if (!$f || !flock($f, LOCK_EX)) stop(500, 'lock');
  $n = json_decode(stream_get_contents($f), true) ?: []; $ip = md5($_SERVER['REMOTE_ADDR'] ?? '');
  if (($n[$ip] ?? 0) >= $max) stop(429, 'too many');
  if (!$n) foreach (glob("$root/$what-*.json") as $old) if (filemtime($old) < time() - 90000) @unlink($old);
  $n[$ip] = ($n[$ip] ?? 0) + 1; ftruncate($f, 0); rewind($f); fwrite($f, json_encode($n)); fclose($f);
}
function nameOf($s) { $s = is_string($s) ? trim(preg_replace('/[\x00-\x1f\s]+/u', ' ', mb_substr($s, 0, 24)) ?? '') : ''; if ($s === '') stop(400, 'name'); return $s; }
function textOk($s, $max) { return is_string($s) && $s !== '' && mb_strlen($s) <= $max; }
function questions($b) {
  $in = $b['info'] ?? null; $qs = $b['qs'] ?? null;
  if (!is_array($in) || !in_array($in['c'] ?? '', ['v', 'g'], true) || !is_int($in['d'] ?? null) || !is_array($qs) || !array_is_list($qs) || !$qs || count($qs) > 120) stop(400, 'bad data');
  $out = [];
  foreach ($qs as $q) {
    if (!is_array($q) || !textOk($q['w'] ?? null, 80) || !in_array($q['k'] ?? '', ['syn', 'bn'], true) || !is_int($q['id'] ?? null) || !is_int($q['a'] ?? null) || $q['a'] < 0 || $q['a'] > 3 || !is_array($q['o'] ?? null) || !array_is_list($q['o']) || count($q['o']) !== 4) stop(400, 'bad data');
    foreach ($q['o'] as $o) if (!textOk($o, 200)) stop(400, 'bad data');
    $out[] = ['w' => $q['w'], 'k' => $q['k'], 'id' => $q['id'], 'a' => $q['a'], 'o' => $q['o']];
  }
  return [['c' => $in['c'], 'd' => $in['d'], 'm' => MARK], $out];
}
function player($name, $now, $team = 0) { return ['n' => $name, 't' => $team, 's' => 0, 'got' => 0, 'ok' => 0, 'ms' => 0, 'bad' => [], 'seen' => $now, 'pick' => null]; }
function freshGame($info, $qs) { return ['r' => bin2hex(random_bytes(4)), 'info' => $info, 'st' => 'lobby', 'i' => 0, 'n' => count($qs), 'from' => 0, 'to' => 0]; }

$do = $_GET['do'] ?? ''; $k = $_GET['k'] ?? ''; $token = $_SERVER['HTTP_X_TOKEN'] ?? '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if (!is_string($do) || !is_string($k) || $post !== ($do !== '')) stop(400, 'request');
$b = [];
if ($post) { $t = base64_decode(file_get_contents('php://input', false, null, 0, 300000), true); $b = $t === false ? null : json_decode($t === '' ? '[]' : $t, true); if (!is_array($b)) stop(400, 'bad data'); }

if ($do === 'new') {
  $name = nameOf($b['n'] ?? ''); [$info, $qs] = questions($b); limit('gnew', 100);
  foreach (glob("$dir/*") as $old) if (filemtime($old) < time() - 86400) @unlink($old);
  for ($try = 0, $f = false; !$f && $try < 50; $try++) { $k = (string) random_int(100000, 999999); $f = @fopen("$dir/$k.json", 'x'); }
  if (!$f || !flock($f, LOCK_EX)) stop(500, 'write');
  $t = bin2hex(random_bytes(12));
  file_put_contents("$dir/$k.q", json_encode($qs));
  fwrite($f, json_encode(freshGame($info, $qs) + ['host' => $t, 'ps' => [$t => player($name, $now)]]));
  echo json_encode(['k' => $k, 't' => $t]); exit;
}

if (!preg_match('/^\d{6}$/D', $k)) stop(404, 'no game');
$f = @fopen("$dir/$k.json", 'r+');
if (!$f) { limit('gmiss', 300); stop(404, 'no game'); }
if (!flock($f, LOCK_EX)) stop(500, 'lock');
$g = json_decode(stream_get_contents($f), true); if (!is_array($g)) stop(404, 'no game');
$qs = json_decode(file_get_contents("$dir/$k.q"), true);
$was = json_encode($g); $now = (int) (microtime(true) * 1000);
function keep() { global $f, $g, $was; $t = json_encode($g); if ($t === $was) return; ftruncate($f, 0); rewind($f); fwrite($f, $t); fflush($f); $was = $t; }

// teams: 0 red, 1 blue, in the order people came: the first half is red. 2 players 1+1, 3 players 2+1, 4 players 2+2.
// Fixed when the game starts; somebody who comes later goes to the smaller team
function sizes() { global $g, $now; $n = [0, 0]; foreach ($g['ps'] as $p) if ($now - $p['seen'] < AWAY) $n[$p['t'] ?? 0]++; return $n; }
function even() { global $g, $now; $half = (int) ceil(array_sum(sizes()) / 2); $i = 0;
  foreach ($g['ps'] as &$p) if ($now - $p['seen'] < AWAY) $p['t'] = $i++ < $half ? 0 : 1;
}

if ($do === 'join') {
  $name = nameOf($b['n'] ?? '');
  if (count($g['ps']) >= MOST) stop(409, 'full');
  $have = array_map(fn($p) => mb_strtolower($p['n']), $g['ps']);
  for ($n = 2, $x = $name; in_array(mb_strtolower($x), $have, true); $n++) $x = "$name $n";
  $t = bin2hex(random_bytes(12)); $n = sizes(); $g['ps'][$t] = player($x, $now, $n[1] < $n[0] ? 1 : 0); keep();
  echo json_encode(['k' => $k, 't' => $t]); exit;
}
if (!is_string($token) || !isset($g['ps'][$token])) stop(403, 'not in this game');
if ($do === 'leave') { $g['ps'][$token]['seen'] = 0; keep(); echo 'true'; exit; }   // nobody waits for this player, no points are lost
if ($now - $g['ps'][$token]['seen'] > 2500) $g['ps'][$token]['seen'] = $now;

// moves the game on by the clock, so it goes on even when the host has left
function advance() { global $g, $qs, $now;
  while (true) {
    if ($g['st'] === 'q' && $now >= $g['from']) {
      $all = true; $any = false;
      foreach ($g['ps'] as $p) if ($p['pick'] !== null) $any = true; elseif ($now - $p['seen'] < AWAY) $all = false;
      if ($now < $g['to'] && !($all && $any)) return;
      foreach ($g['ps'] as &$p) {
        if ($p['pick'] === null) { $p['got'] = 0; $p['ms'] += ASK; }   // no answer: no points, none lost
        if ($p['pick'] === null || $p['pick'][0] !== $qs[$g['i']]['a']) $p['bad'][] = $g['i'];
      }
      unset($p); $g['st'] = 'show'; $g['to'] = min($now, $g['to']) + SHOW;
    } elseif ($g['st'] === 'show' && $now >= $g['to']) {
      if ($g['i'] + 1 >= $g['n']) { $g['st'] = 'end'; return; }
      $g['i']++; ask($g['to'] + GAP);
    } else return;
  }
}
function ask($from) { global $g; $g['st'] = 'q'; $g['from'] = $from; $g['to'] = $from + ASK + LATE; foreach ($g['ps'] as &$p) $p['pick'] = null; }
advance();

if ($do === 'start' || $do === 'again') {
  if ($token !== $g['host']) stop(403, 'host only');
  if ($do === 'again') {
    if ($g['st'] !== 'end' && $g['st'] !== 'lobby') stop(409, 'running');
    [$info, $qs] = questions($b); file_put_contents("$dir/$k.q", json_encode($qs));
    $g = freshGame($info, $qs) + $g; foreach ($g['ps'] as &$p) $p = player($p['n'], $p['seen'], $p['t'] ?? 0); unset($p);
  } elseif ($g['st'] === 'lobby') {
    foreach ($g['ps'] as $t => $p) if ($t !== $token && $now - $p['seen'] > 20000) unset($g['ps'][$t]);   // left while waiting
    even(); ask($now + READY);
  }
} elseif ($do === 'stop') {
  if ($token !== $g['host']) stop(403, 'host only');
  if ($g['st'] === 'lobby') stop(409, 'not running');
  if ($g['st'] !== 'end') {
    $asked = $g['st'] === 'show';                    // a question nobody has answered yet does not count
    if ($g['st'] === 'q') foreach ($g['ps'] as &$p) if ($p['pick'] !== null) { $asked = true; if ($p['pick'][0] !== $qs[$g['i']]['a']) $p['bad'][] = $g['i']; }
    unset($p); $g['n'] = $g['i'] + ($asked ? 1 : 0); $g['st'] = 'end';
  }
} elseif ($do === 'ans') {
  $a = $b['a'] ?? null; $p = &$g['ps'][$token];
  if (!is_int($a) || $a < 0 || $a > 3) stop(400, 'bad data');
  if ($g['st'] === 'q' && ($b['i'] ?? null) === $g['i'] && $p['pick'] === null && $now >= $g['from']) {
    $right = $a === $qs[$g['i']]['a']; if ($right) $p['ok']++; $m = $g['info']['m'] ?? MARK;
    $p['got'] = $right ? $m : -$m; $p['s'] += $p['got']; $p['ms'] += min(ASK, $now - $g['from']); $p['pick'] = [$a];
  }
  unset($p); advance();
} elseif ($post) stop(400, 'request');
if ($g['st'] === 'lobby') even();
keep();

$me = $g['ps'][$token]; $q = $qs[$g['i']] ?? null; $list = $g['ps'];
if ($g['st'] === 'q') foreach ($list as &$p) if ($p['pick'] !== null) $p['s'] -= $p['got'];   // nobody learns early who was right
unset($p);
// same points: the quicker one is first
uasort($list, fn($x, $y) => $y['s'] <=> $x['s'] ?: $x['ms'] <=> $y['ms']);
$out = ['at' => $now, 'k' => $k, 'r' => $g['r'], 'st' => $g['st'], 'i' => $g['i'], 'n' => $g['n'], 'info' => $g['info'], 'host' => $token === $g['host'], 'ps' => []];
foreach ($list as $t => $p) $out['ps'][] = ['n' => $p['n'], 't' => $p['t'] ?? 0, 's' => $p['s'], 'ok' => $p['ok'], 'on' => $now - $p['seen'] < AWAY, 'me' => $t === $token, 'h' => $t === $g['host'], 'in' => $p['pick'] !== null];
if ($g['st'] === 'q' && $now < $g['from']) { $out['st'] = 'wait'; $out['left'] = $g['from'] - $now; }   // the question is not given out early
elseif ($g['st'] === 'q') $out += ['left' => max(0, $g['to'] - LATE - $now), 'q' => ['w' => $q['w'], 'k' => $q['k'], 'o' => $q['o']], 'pick' => $me['pick'][0] ?? null];
elseif ($g['st'] === 'show') $out += ['left' => max(0, $g['to'] - $now), 'q' => $q, 'pick' => $me['pick'][0] ?? null, 'got' => $me['got']];
elseif ($g['st'] === 'end') $out['bad'] = array_values(array_unique(array_map(fn($i) => $qs[$i]['id'], $me['bad'])));
echo json_encode($out);
