<?php
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("DAILY_NEWS_READ");

$selectStatement = $dbPdo->query("SELECT `id`, `title`, `message`, `priority`, `start`, `end`, `lastEdit` FROM `daily_news` ORDER BY `priority` DESC, `start` DESC;");
$resultList = $selectStatement->fetchAll(PDO::FETCH_ASSOC);

foreach ($resultList as &$result) {
	$result["priority"] = ($result["priority"] == 1);
}

echo json_encode($resultList);
