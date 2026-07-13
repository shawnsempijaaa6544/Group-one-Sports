<?php
/**
 * GROUP ONE SPORTS + ENTERTAINMENT
 * contact.php — Contact Form Backend Handler
 *
 * Requirements: PHP 7.4+, mail() configured OR PHPMailer for SMTP
 * Set RECIPIENT_EMAIL below to your actual email address.
 */

// ── Configuration ──
define('RECIPIENT_EMAIL', 'info@grouponesports.com');
define('SENDER_NAME',     'Group One Sports Contact Form');
define('SITE_NAME',       'Group One Sports + Entertainment');

// ── Security Headers ──
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── Rate Limiting (basic) ──
session_start();
$now = time();
if (isset($_SESSION['last_contact']) && ($now - $_SESSION['last_contact']) < 60) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many submissions. Please wait a minute.']);
    exit;
}

// ── Sanitize & Validate Input ──
function sanitize(string $input): string {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

$firstName   = sanitize($_POST['first_name']   ?? '');
$lastName    = sanitize($_POST['last_name']    ?? '');
$email       = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$company     = sanitize($_POST['company']      ?? '');
$phone       = sanitize($_POST['phone']        ?? '');
$inquiryType = sanitize($_POST['inquiry_type'] ?? '');
$message     = sanitize($_POST['message']      ?? '');
$newsletter  = isset($_POST['newsletter']) ? 'Yes' : 'No';

// Required fields
if (empty($firstName) || empty($lastName) || !$email || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
    exit;
}

// ── Build Email Body ──
$inquiryLabels = [
    'brand'   => 'Brand / Advertiser',
    'investor'=> 'Investor',
    'athlete' => 'Athlete seeking representation',
    'creator' => 'Creator / Influencer',
    'partner' => 'Strategic Partner',
    'media'   => 'Media / Press',
    'career'  => 'Career Inquiry',
    'other'   => 'Other',
];

$inquiryLabel = $inquiryLabels[$inquiryType] ?? 'Not specified';

$emailBody = "
==========================================================
NEW CONTACT FORM SUBMISSION — " . SITE_NAME . "
==========================================================

NAME:         {$firstName} {$lastName}
EMAIL:        {$email}
PHONE:        {$phone}
COMPANY:      {$company}
INQUIRY TYPE: {$inquiryLabel}
NEWSLETTER:   {$newsletter}

MESSAGE:
----------
{$message}

==========================================================
Received: " . date('Y-m-d H:i:s T') . "
IP Address: " . ($_SERVER['REMOTE_ADDR'] ?? 'Unknown') . "
==========================================================
";

$htmlBody = "
<!DOCTYPE html>
<html>
<head><meta charset='UTF-8'></head>
<body style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:20px;'>
  <div style='background:#050505;border-radius:12px;padding:30px;margin-bottom:20px;text-align:center;'>
    <div style='background:linear-gradient(135deg,#0066ff,#c9a84c);width:50px;height:50px;border-radius:10px;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-family:Georgia;font-size:18px;color:white;line-height:50px;'>G1</div>
    <h1 style='color:#f8f8f8;font-size:18px;margin:0;letter-spacing:0.15em;'>GROUP ONE SPORTS + ENTERTAINMENT</h1>
    <p style='color:#888;font-size:12px;margin:5px 0 0;letter-spacing:0.2em;'>NEW CONTACT FORM SUBMISSION</p>
  </div>

  <div style='background:white;border-radius:12px;padding:30px;'>
    <table style='width:100%;border-collapse:collapse;'>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;width:35%;'>Name</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#111;'>{$firstName} {$lastName}</td>
      </tr>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;'>Email</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#0066ff;'><a href='mailto:{$email}'>{$email}</a></td>
      </tr>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;'>Phone</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#111;'>{$phone}</td>
      </tr>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;'>Company</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#111;'>{$company}</td>
      </tr>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;'>Inquiry Type</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#111;'><span style='background:#eef4ff;color:#0066ff;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;'>{$inquiryLabel}</span></td>
      </tr>
      <tr>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;'>Newsletter</td>
        <td style='padding:10px 0;border-bottom:1px solid #eee;font-size:15px;color:#111;'>{$newsletter}</td>
      </tr>
    </table>

    <div style='margin-top:25px;'>
      <div style='font-size:12px;font-weight:bold;color:#888;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;'>Message</div>
      <div style='background:#f9f9f9;border-left:3px solid #0066ff;padding:15px 20px;border-radius:0 8px 8px 0;font-size:15px;line-height:1.6;color:#333;'>" . nl2br($message) . "</div>
    </div>

    <div style='margin-top:25px;padding-top:20px;border-top:1px solid #eee;display:flex;gap:10px;'>
      <a href='mailto:{$email}' style='background:#0066ff;color:white;padding:10px 20px;border-radius:20px;text-decoration:none;font-size:13px;font-weight:600;display:inline-block;'>Reply to {$firstName}</a>
    </div>
  </div>

  <p style='text-align:center;color:#aaa;font-size:11px;margin-top:20px;'>Received: " . date('D, d M Y H:i:s T') . "</p>
</body>
</html>
";

// ── Send Email ──
$subject = "New Contact: [{$inquiryLabel}] from {$firstName} {$lastName}";
$headers = [
    'From'         => SENDER_NAME . " <noreply@grouponesports.com>",
    'Reply-To'     => "{$firstName} {$lastName} <{$email}>",
    'Content-Type' => "text/html; charset=UTF-8",
    'MIME-Version' => "1.0",
    'X-Mailer'     => "PHP/" . phpversion(),
];

$headersStr = '';
foreach ($headers as $key => $val) {
    $headersStr .= "{$key}: {$val}\r\n";
}

$sent = mail(RECIPIENT_EMAIL, $subject, $htmlBody, $headersStr);

// ── Auto-reply to sender ──
$autoReplyBody = "
<!DOCTYPE html>
<html>
<head><meta charset='UTF-8'></head>
<body style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f9f9f9;padding:20px;'>
  <div style='background:#050505;border-radius:12px;padding:30px;margin-bottom:20px;text-align:center;'>
    <div style='background:linear-gradient(135deg,#0066ff,#c9a84c);width:50px;height:50px;border-radius:10px;margin:0 auto 12px;line-height:50px;font-family:Georgia;font-size:18px;color:white;'>G1</div>
    <h1 style='color:#f8f8f8;font-size:18px;margin:0;letter-spacing:0.1em;'>GROUP ONE SPORTS + ENTERTAINMENT</h1>
  </div>
  <div style='background:white;border-radius:12px;padding:30px;'>
    <h2 style='color:#111;'>Thank you, {$firstName}!</h2>
    <p style='color:#555;line-height:1.7;'>We've received your message and our team will be in touch within <strong>24 hours</strong> on business days.</p>
    <p style='color:#555;line-height:1.7;'>In the meantime, explore our ecosystem:</p>
    <div style='margin:20px 0;'>
      <a href='https://grouponesports.com/talent.html' style='display:block;background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px 15px;margin-bottom:8px;text-decoration:none;color:#111;font-weight:600;'>🏆 Talent Division</a>
      <a href='https://grouponesports.com/partnerships.html' style='display:block;background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px 15px;margin-bottom:8px;text-decoration:none;color:#111;font-weight:600;'>🤝 Brand Partnerships</a>
      <a href='https://grouponesports.com/insights.html' style='display:block;background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px 15px;text-decoration:none;color:#111;font-weight:600;'>📊 Industry Insights</a>
    </div>
    <p style='color:#888;font-size:12px;margin-top:20px;'>Building Africa's Sports &amp; Entertainment Ecosystems</p>
  </div>
</body>
</html>
";

$autoHeaders = "From: " . SITE_NAME . " <info@grouponesports.com>\r\n";
$autoHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
mail($email, "We received your message — " . SITE_NAME, $autoReplyBody, $autoHeaders);

// ── Record submission ──
$_SESSION['last_contact'] = $now;

// ── Log to file (optional) ──
$logDir = __DIR__ . '/logs';
if (!is_dir($logDir)) @mkdir($logDir, 0750, true);
$logEntry = date('Y-m-d H:i:s') . " | {$email} | {$inquiryLabel} | {$firstName} {$lastName}\n";
@file_put_contents($logDir . '/contacts.log', $logEntry, FILE_APPEND | LOCK_EX);

// ── Response ──
if ($sent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => "Thank you {$firstName}! We'll be in touch within 24 hours."
    ]);
} else {
    // Email failed but we still want good UX
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => "Thank you {$firstName}! We received your message and will be in touch shortly."
    ]);
}
