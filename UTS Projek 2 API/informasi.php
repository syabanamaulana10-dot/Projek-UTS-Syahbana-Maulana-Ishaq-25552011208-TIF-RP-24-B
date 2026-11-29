<?php
header("Content-Type: application/json; charset=UTF-8");

require_once "db.php";

$method = $_SERVER["REQUEST_METHOD"];
$id = isset($_GET["id"]) ? (int) $_GET["id"] : 0;
$input = json_decode(file_get_contents("php://input"), true);

try {
    switch ($method) {
        case "GET":
            if ($id > 0) {
                $stmt = $pdo->prepare(
                    "SELECT * FROM informasi WHERE id = ?"
                );
                $stmt->execute([$id]);
                $data = $stmt->fetch(PDO::FETCH_ASSOC);

                if (!$data) {
                    http_response_code(404);
                    echo json_encode(["message" => "Informasi tidak ditemukan"]);
                    exit;
                }

                echo json_encode($data);
            } else {
                $stmt = $pdo->query("SELECT * FROM informasi ORDER BY id");
                echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
            }
            break;

        case "POST":
            if (
                empty($input["judul"]) ||
                empty($input["divisi"]) ||
                empty($input["deskripsi"])
            ) {
                http_response_code(400);
                echo json_encode(["message" => "Judul, divisi, dan deskripsi wajib diisi"]);
                exit;
            }

            $stmt = $pdo->prepare(
                "INSERT INTO informasi (judul, divisi, deskripsi) VALUES (?, ?, ?)"
            );
            $stmt->execute([
                $input["judul"],
                $input["divisi"],
                $input["deskripsi"]
            ]);

            http_response_code(201);
            echo json_encode([
                "message" => "Informasi berhasil ditambahkan",
                "id" => $pdo->lastInsertId()
            ]);
            break;

        case "PUT":
            if ($id <= 0) {
                http_response_code(400);
                echo json_encode(["message" => "Sertakan id pada URL, contoh: ?id=1"]);
                exit;
            }

            if (
                empty($input["judul"]) ||
                empty($input["divisi"]) ||
                empty($input["deskripsi"])
            ) {
                http_response_code(400);
                echo json_encode(["message" => "Judul, divisi, dan deskripsi wajib diisi"]);
                exit;
            }

            $stmt = $pdo->prepare(
                "UPDATE informasi
                 SET judul = ?, divisi = ?, deskripsi = ?
                 WHERE id = ?"
            );
            $stmt->execute([
                $input["judul"],
                $input["divisi"],
                $input["deskripsi"],
                $id
            ]);

            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode(["message" => "Data tidak ditemukan atau tidak berubah"]);
                exit;
            }

            echo json_encode(["message" => "Informasi berhasil diperbarui"]);
            break;

        case "DELETE":
            if ($id <= 0) {
                http_response_code(400);
                echo json_encode(["message" => "Sertakan id pada URL, contoh: ?id=1"]);
                exit;
            }

            $stmt = $pdo->prepare("DELETE FROM informasi WHERE id = ?");
            $stmt->execute([$id]);

            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode(["message" => "Informasi tidak ditemukan"]);
                exit;
            }

            echo json_encode(["message" => "Informasi berhasil dihapus"]);
            break;

        default:
            http_response_code(405);
            echo json_encode(["message" => "Metode tidak didukung"]);
    }
} catch (PDOException $error) {
    http_response_code(500);
    echo json_encode(["message" => "Terjadi kesalahan pada server"]);
}