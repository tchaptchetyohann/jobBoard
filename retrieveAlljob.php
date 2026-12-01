<?php


header('Content-Type: application/json');

try {


    // 2. Connect to database
    $conn = new PDO("mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4", "root", "");
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $conn->prepare("SELECT * FROM `job`");
//    $stmt->execute([':companyName' => $companyName]);
    $stmt->execute();
    $job = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 4. Check password and return JSON

    echo json_encode([

        "user" => $job
    ]);

} catch (Throwable $e) {
    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}

?>