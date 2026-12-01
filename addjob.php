<?php

header('Content-Type: application/JSON');

try {

    // 1. Receive data from JavaScript
    $jobTitle = $_POST['jobTitle'];
    $companyName = $_POST['companyName'];
    $pay = $_POST['pay'];
    $location=$_POST['joblocation'];

    $jobdesription = $_POST['jobdesription'] ?? null;

    // 2. Connect to database
    $dbuser = "root";
    $dbpass = "";
    $connectionString = "mysql:host=127.0.0.1;port=3307;dbname=jobboard;charset=utf8mb4";

    $conn = new PDO($connectionString, $dbuser, $dbpass);

    $conn->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );


    // 4. Prepare SQL statement
    $sql = "INSERT INTO job(Company, Jobtitle, Pay, Description,Location)VALUES (:companyName, :jobTitle, :pay, :jobdesription,:location)";

    $stmt = $conn->prepare($sql);

    // 5. Execute SQL statement
    $stmt->execute([
        ':companyName' => $companyName,
        ':jobTitle' => $jobTitle,
        ':pay' => $pay,
        ':jobdesription' => $jobdesription,
        ':location'=>$location,

    ]);

    echo json_encode([
        "success" => true,
        "message" => "Job submitted"
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e,
    ]);

}
?>