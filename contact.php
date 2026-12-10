<?php
/* WORKWITHANUJ — enquiry endpoint (Contact page). Real backend: every valid enquiry is stored on the server
   and, when CONTACT_TO is set in contact-config.php, e-mailed. Success is only reported after it is stored/sent. */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
function out($code,$a){http_response_code($code);echo json_encode($a);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST')out(405,['ok'=>false,'error'=>'Method not allowed']);
$cfg=['CONTACT_TO'=>'','CONTACT_FROM'=>'','ADMIN_KEY'=>''];
if(is_file(__DIR__.'/contact-config.php'))$cfg=array_merge($cfg,(array)include __DIR__.'/contact-config.php');
$raw=file_get_contents('php://input');$d=json_decode($raw,true);if(!is_array($d))$d=$_POST;
$s=function($k,$n=500)use($d){$v=isset($d[$k])?(string)$d[$k]:'';$v=trim(str_replace(["\r","\0"],'',$v));return mb_substr($v,0,$n);};
if($s('website')!=='')out(200,['ok'=>true]); // honeypot: bots get a quiet response, nothing stored
$name=$s('name',120);$email=$s('email',160);$msg=$s('message',5000);$service=$s('service',120);$budget=$s('budget',60);$cur=$s('currency',3);
$err=[];if($name==='')$err[]='name';if(!filter_var($email,FILTER_VALIDATE_EMAIL))$err[]='email';if(mb_strlen($msg)<10)$err[]='message';
if($err)out(422,['ok'=>false,'error'=>'Invalid: '.implode(', ',$err)]);
$SERV=["Creative Direction & Concept Development","Pre-Production, Storyboarding & Visual Planning","Filmmaking & Video Production","Cinematography & Director of Photography (DOP)","VFX & Visual Effects Compositing","Video Editing & Post-Production","Motion Graphics & 2D/3D Animation","AI Creative Technology & Generative AI","Photography & Photo Post-Production","Brand Content Creation & Advertising","Scriptwriting, Content Writing & Storytelling","Graphic Design & Branding","Sound Design & Audio Post-Production","Color Grading & Visual Finishing","Web Design & Development","Event Production & Management","Art, Illustration & Visual Development","Freelance, Remote & Creative Production Services","Set Designing & Production Design"];
if($service!==''&&!in_array($service,$SERV,true))out(422,['ok'=>false,'error'=>'Invalid service']);
if(!in_array($cur,['','INR','USD'],true))out(422,['ok'=>false,'error'=>'Invalid currency']);
/* storage: outside the web root when possible */
$dir=dirname(__DIR__).'/workwithanuj-enquiries';
if(!is_dir($dir)&&!@mkdir($dir,0750,true)){$dir=__DIR__.'/enquiries-data';if(!is_dir($dir))@mkdir($dir,0750,true);if(!is_file($dir.'/.htaccess'))@file_put_contents($dir.'/.htaccess',"Require all denied\nDeny from all\n");}
/* simple rate limit: 5 per 10 min per IP */
$ip=$_SERVER['REMOTE_ADDR']??'0';$rl=$dir.'/rl-'.md5($ip).'.txt';$now=time();$hits=array_filter(@file($rl,FILE_IGNORE_NEW_LINES)?:[],function($t)use($now){return $now-(int)$t<600;});
if(count($hits)>=5)out(429,['ok'=>false,'error'=>'Too many messages, try later']);$hits[]=$now;@file_put_contents($rl,implode("\n",$hits));
$rec=['time'=>date('c'),'name'=>$name,'email'=>$email,'service'=>$service,'budget'=>$budget,'currency'=>$cur,'message'=>$msg,'ip'=>$ip,'ua'=>mb_substr($_SERVER['HTTP_USER_AGENT']??'',0,200)];
$stored=@file_put_contents($dir.'/enquiries.jsonl',json_encode($rec,JSON_UNESCAPED_UNICODE)."\n",FILE_APPEND|LOCK_EX)!==false;
$mailed=null;
if($cfg['CONTACT_TO']){
 $host=preg_replace('/^www\./','',$_SERVER['HTTP_HOST']??'workwithanuj.com');$from=$cfg['CONTACT_FROM']?:('no-reply@'.$host);
 $sub='=?UTF-8?B?'.base64_encode('New enquiry — '.$name.($service?' — '.$service:'')).'?=';
 $body="New enquiry from the WORKWITHANUJ Contact page\n\nName: $name\nEmail: $email\nService: ".($service?:'—')."\nBudget: ".($budget?"$budget ($cur)":'—')."\n\nMessage:\n$msg\n\n— ".date('d M Y H:i');
 $h="From: WORKWITHANUJ <$from>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8\r\nMIME-Version: 1.0";
 $mailed=@mail($cfg['CONTACT_TO'],$sub,$body,$h);
}
if(!$stored&&!$mailed)out(500,['ok'=>false,'error'=>'Server could not save the message']);
out(200,['ok'=>true,'stored'=>$stored,'mailed'=>$mailed]);
