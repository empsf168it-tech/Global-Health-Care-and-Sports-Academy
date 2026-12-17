<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed.'
    ]);
    exit();
}

include 'db_connect.php';

$full_name = trim($_POST['fullName'] ?? '');
$age_raw = trim($_POST['age'] ?? '');
$phone = trim($_POST['mobile'] ?? $_POST['phone'] ?? '');
$email = trim($_POST['email'] ?? '');
$sport_category = trim($_POST['sportCategory'] ?? '');

if ($full_name === '' || $age_raw === '' || $phone === '' || $email === '' || $sport_category === '') {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'All required fields must be completed.'
    ]);
    $conn->close();
    exit();
}

if (!ctype_digit($age_raw) || (int)$age_raw < 4 || (int)$age_raw > 100) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please provide a valid age between 4 and 100.'
    ]);
    $conn->close();
    exit();
}
$age = (int)$age_raw;

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please provide a valid email address.'
    ]);
    $conn->close();
    exit();
}

$phone_digits = preg_replace('/\D/', '', $phone);
if (strlen($phone_digits) < 10 || strlen($phone_digits) > 15) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Please provide a valid mobile number.'
    ]);
    $conn->close();
    exit();
}

$full_name = substr($full_name, 0, 150);
$phone = substr($phone, 0, 20);
$email = substr($email, 0, 150);
$sport_category = substr($sport_category, 0, 100);

$stmt = $conn->prepare(
    'INSERT INTO sport_interest_registrations (full_name, age, phone, email, sport_category) VALUES (?, ?, ?, ?, ?)'
);

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database error while preparing registration.'
    ]);
    $conn->close();
    exit();
}

$stmt->bind_param('sisss', $full_name, $age, $phone, $email, $sport_category);

if ($stmt->execute()) {
    echo json_encode([
        'status' => 'success',
        'id' => $stmt->insert_id
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Could not save your registration. Please try again.'
    ]);
}

$stmt->close();
$conn->close();
?>
