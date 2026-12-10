<?php
/* Private inbox: enquiries.php?key=ADMIN_KEY — lists every enquiry stored by contact.php (newest first). */
$cfg=is_file(__DIR__.'/contact-config.php')?(array)include __DIR__.'/contact-config.php':[];
if(empty($cfg['ADMIN_KEY'])||!hash_equals($cfg['ADMIN_KEY'],(string)($_GET['key']??''))){http_response_code(404);exit('Not found');}
header('X-Robots-Tag: noindex');
$f=dirname(__DIR__).'/workwithanuj-enquiries/enquiries.jsonl';if(!is_file($f))$f=__DIR__.'/enquiries-data/enquiries.jsonl';
$rows=is_file($f)?array_reverse(array_filter(array_map(function($l){return json_decode($l,true);},file($f)))):[];
$e=function($v){return htmlspecialchars((string)$v,ENT_QUOTES,'UTF-8');};
?><!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Enquiries (<?= count($rows) ?>)</title>
<style>body{background:#000;color:#fff;font:13px/1.5 "Space Mono",monospace;padding:24px;max-width:900px;margin:auto}.e{border:1px solid #555;padding:14px 18px;margin:0 0 14px}.m{color:#aaa;font-size:11px}pre{white-space:pre-wrap;font:inherit;margin:10px 0 0}a{color:#fff}</style>
<h1>[ ENQUIRIES — <?= count($rows) ?> ]</h1>
<?php foreach($rows as $r): ?><div class="e"><div class="m"><?= $e($r['time']) ?></div><b><?= $e($r['name']) ?></b> — <a href="mailto:<?= $e($r['email']) ?>"><?= $e($r['email']) ?></a><br>SERVICE: <?= $e($r['service']?:'—') ?> · BUDGET: <?= $e($r['budget']?$r['budget'].' ('.$r['currency'].')':'—') ?><pre><?= $e($r['message']) ?></pre></div><?php endforeach; if(!$rows) echo '<p>No enquiries yet.</p>'; ?>
