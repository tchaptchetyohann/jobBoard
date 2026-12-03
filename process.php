<?php

header('Content-Type: application/JSON');

try {

    // 1. Receive data from JavaScript
    $fullname = $_POST['fullname'];
    $email = $_POST['email'];
    $role = $_POST['role'];
    $password = $_POST['password'];
    $company = $_POST['company'] ?? null;

    // 2. Connect to database
    $dbuser = "root";
    $dbpass = "";
    $connectionString = "mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4";

    $conn = new PDO($connectionString, $dbuser, $dbpass);

    $conn->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );
    if (
        empty($fullname) ||
        empty($email) ||
        empty($role)||
        empty($password)
    ) {
        throw new Exception("Missing application information.");
    }

    // 3. Hash the password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // 4. Prepare SQL statement
    $sql = "INSERT INTO user(Fullname, Email, Role, Password, Company)VALUES (:fullname, :email, :role, :password, :company)";

    $stmt = $conn->prepare($sql);

    // 5. Execute SQL statement
    $stmt->execute([
        ':fullname' => $fullname,
        ':email' => $email,
        ':role' => $role,
        ':password' => $hashedPassword,
        ':company' => $company
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Registered successfully"
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e,
    ]);

}
?>