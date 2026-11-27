<?php
$host = getenv("DB_HOST") ?: "joana-mysql";
$dbname = getenv("DB_NAME") ?: "joana_db";
$username = getenv("DB_USER") ?: "root";
$password = getenv("DB_PASSWORD");

if ($password === false) {
    http_response_code(500);
    exit("Database password is not configured.");
}

try {
    $conn = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );

    echo "<h2>PHP and MySQL Connected Successfully!</h2>";
    echo "<p>Database: " . $dbname . "</p>";

} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>
