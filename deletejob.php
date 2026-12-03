
<?php

header('Content-Type: application/json');

try {

    // 1. Get data from frontend
    $jobTitle = $_POST['jobTitle'] ?? '';
    $companyName = $_POST['companyNames'] ?? '';

    // 2. Connect to database
    $conn = new PDO(
        "mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4",
        "root",
        ""
    );

    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 3. Delete the job
    $stmt = $conn->prepare("DELETE FROM `job` WHERE Company = :companyName AND Jobtitle = :jobTitle"
    );

    $stmt->execute([
        ':companyName' => $companyName,
        ':jobTitle' => $jobTitle
    ]);

    // 4. Return JSON
    echo json_encode([
        "success" => true,
        "message" => "Job deleted successfully",
        "deletedRows" => $stmt->rowCount()
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);

}

?>
