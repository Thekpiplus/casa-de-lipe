<?php
// Temporary deliverability test; removed right after use.
if (($_GET['t'] ?? '') !== 'pm27es6jygthrwv1kxdouaz0') { http_response_code(404); exit; }
date_default_timezone_set('Asia/Bangkok');
header('Content-Type: application/json');
function encodeHeader($v) { return '=?UTF-8?B?' . base64_encode($v) . '?='; }
$from = 'website@casadelipe.com';
$to = 'test-jcdm13joc@srv1.mail-tester.com';
$name = 'ทดสอบระบบฟอร์ม (Website test)';
$email = 'website-test@casadelipe.com';
$body = "Name:       $name\nEmail:      $email\nTelephone:  0636495942\nGuests:     1\nVilla:      family-ocean-view-villa-with-private-pool\nInterest:   booking\nLanguage:   th\n\nนี่คือข้อความทดสอบจากแบบฟอร์มเว็บไซต์ casadelipe.com\n\n--\nSent from the contact form on casadelipe.com\n";
$headers = [
    'From' => encodeHeader('Casa De Lipe Website') . " <$from>",
    'Reply-To' => encodeHeader($name) . " <$email>",
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
    'X-Mailer' => 'casadelipe.com',
];
$h = '';
foreach ($headers as $k => $v) $h .= "$k: $v\r\n";
$ok = mail($to, encodeHeader('Website enquiry: booking - ' . $name), chunk_split(base64_encode($body)), rtrim($h), '-f' . $from);
echo json_encode(['ok' => $ok, 'php' => PHP_VERSION]);