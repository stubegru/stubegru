<?php
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("DAILY_NEWS_READ");

$newsId = $_GET["id"];

$selectStatement = $dbPdo->prepare("SELECT `id`, `title`, `message`, `priority`, `start`, `end`, `lastEdit` FROM `daily_news` WHERE id=:newsId;");
$selectStatement->bindValue(':newsId', $newsId);
$selectStatement->execute();
$result = $selectStatement->fetch(PDO::FETCH_ASSOC);
$result["priority"] = ($result["priority"] == 1);

echo json_encode($result);
