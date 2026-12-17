<?php
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed.'
    ]);
    exit();
}

$admin_password = 'ghcsa2026';
$submitted_password = $_POST['password'] ?? '';

if ($submitted_password !== $admin_password) {
    http_response_code(401);
    echo json_encode([
        'status' => 'error',
        'message' => 'Wrong password! Please try again.'
    ]);
    exit();
}

include 'db_connect.php';

$leads = [];
$leads_res = $conn->query('SELECT id, full_name, email, phone, submitted_at FROM membership_applications ORDER BY id DESC');
if ($leads_res) {
    while ($row = $leads_res->fetch_assoc()) {
        $leads[] = $row;
    }
}

$registrations = [];
$reg_res = $conn->query('SELECT id, full_name, age, phone, email, sport_category, submitted_at FROM sport_interest_registrations ORDER BY id DESC');
if ($reg_res) {
    while ($row = $reg_res->fetch_assoc()) {
        $registrations[] = $row;
    }
}

$conn->close();

echo json_encode([
    'status' => 'success',
    'source' => 'mysql',
    'leads' => $leads,
    'registrations' => $registrations
]);
?>
