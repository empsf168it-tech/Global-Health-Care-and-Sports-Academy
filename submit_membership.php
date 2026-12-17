<?php
include 'db_connect.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $full_name = $_POST['fullName'] ?? '';
    $email = $_POST['email'] ?? '';
    $phone = $_POST['phone'] ?? '';

    if (!empty($full_name) && !empty($email) && !empty($phone)) {
        $stmt = $conn->prepare("INSERT INTO membership_applications (full_name, email, phone) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $full_name, $email, $phone);

        if ($stmt->execute()) {
            echo "success";
        } else {
            echo "error: " . $stmt->error;
        }
        $stmt->close();
    } else {
        echo "missing_fields";
    }
    $conn->close();
}
?>