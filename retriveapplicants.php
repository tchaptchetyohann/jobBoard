<?php

header('Content-Type: application/json');

try {

    // 1. Connect to database
    $conn = new PDO(
        "mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4",
        "root",
        ""
    );

    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 2. Receive information from JavaScript
    $companyName = $_POST['companyNames'] ?? '';
    $jobTitle = $_POST['jobTitle'] ?? '';

    // 3. Retrieve applications for this particular job
    $stmt = $conn->prepare("SELECT * FROM application WHERE Company = :companyName AND Jobtitle = :jobTitle");

    $stmt->execute([
        ':companyName' => $companyName,
        ':jobTitle' => $jobTitle
    ]);

    $applications = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 4. Return information to JavaScript
    echo json_encode([
        "success" => true,
        "user" => $applications
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}

?>