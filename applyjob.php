<?php
?><?php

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
    $applicantName = $_POST['applicantName'] ?? '';
    $jobTitle = $_POST['jobTitle'] ?? '';
    $companyName = $_POST['companyName'] ?? '';

    // 3. Check required information
    if (
        empty($applicantName) ||
        empty($jobTitle) ||
        empty($companyName)
    ) {
        throw new Exception("Missing application information.");
    }

    // 4. Check the uploaded resume
    if (
        !isset($_FILES['applicantResume']) ||
        $_FILES['applicantResume']['error'] !== UPLOAD_ERR_OK
    ) {
        throw new Exception("Please upload your resume.");
    }

    $resume = $_FILES['applicantResume'];

    if ($resume['size'] > 5 * 1024 * 1024) {
        throw new Exception("Resume must be smaller than 5 MB.");
    }

    // Check that the file is a PDF
    $fileInfo = new finfo(FILEINFO_MIME_TYPE);
    $fileType = $fileInfo->file($resume['tmp_name']);

    if ($fileType !== 'application/pdf') {
        throw new Exception("Only PDF files are accepted.");
    }

    // 5. Create upload directory
    $uploadDirectory = __DIR__ . '/uploads/resumes/';

    if (!is_dir($uploadDirectory)) {
        mkdir($uploadDirectory, 0755, true);
    }

    // Generate a unique filename
    $fileName = bin2hex(random_bytes(16)) . '.pdf';

    $resumePath = $uploadDirectory . $fileName;

    if (!move_uploaded_file($resume['tmp_name'], $resumePath)) {
        throw new Exception("Unable to upload resume.");
    }

    // 6. Save application in database
    $stmt = $conn->prepare("INSERT INTO application(Applicant, Jobtitle, Company, Status, Resume)VALUES(:applicant_name, :job_title, :company_name, :status, :resume)"
    );

    $stmt->execute([
        ':applicant_name' => $applicantName,
        ':job_title' => $jobTitle,
        ':company_name' => $companyName,
        ':status' => 'Pending',
        ':resume' => 'uploads/resumes/' . $fileName
    ]);

    // 7. Return response to JavaScript
    echo json_encode([
        "success" => true,
        "message" => "Your application was submitted successfully!"
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}

?>