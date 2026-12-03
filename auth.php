<?php
header('Content-Type: application/json');

try {
    // 1. Get data from frontend
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    // 2. Connect to database
    $conn = new PDO("mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4", "root", "");
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    if (
        empty($email) ||
        empty($password)
    ) {
        throw new Exception("Missing application information.");
    }
    // 3. Find the user
    $stmt = $conn->prepare("SELECT * FROM `user` WHERE email = :email");
    $stmt->execute([':email' => $email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // 4. Check password and return JSON
    if ($user && password_verify($password, $user['Password'])) {
        echo json_encode([
            "success" => true,
            "message" => "Login successful!",
            "user" => $user
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Invalid email or password"
        ]);
    }
} catch (Throwable $e) {
    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
?>