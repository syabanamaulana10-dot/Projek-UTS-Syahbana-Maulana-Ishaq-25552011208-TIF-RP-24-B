<?php
$host = "localhost";
$dbname = "shaq_corp_api";
$username = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $error) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode([
        "message" => "Koneksi database gagal",
        "error" => $error->getMessage()
    ]);
    exit;
}