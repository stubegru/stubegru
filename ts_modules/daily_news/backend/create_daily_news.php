<?php
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("DAILY_NEWS_WRITE");
require_once "$BASE_PATH/modules/notifications/notification_system.php";

$own_id = $_SESSION["id"];

$title = $_POST["title"];
$message = $_POST["message"];
$start = $_POST["start"];
$end = $_POST["end"];
$priority = $_POST["priority"];
$priority = ($priority == "true") ? 1 : 0; //map true/false to 1/0

$insertStatement = $dbPdo->prepare("INSERT INTO `daily_news`(`title`, `message`, `priority`, `start`, `end`, `lastEdit`) VALUES (:title, :message, :priority, :start, :end, NOW())");
$insertStatement->bindValue(':title', $title);
$insertStatement->bindValue(':message', $message);
$insertStatement->bindValue(':start', $start);
$insertStatement->bindValue(':end', $end);
$insertStatement->bindValue(':priority', $priority);
$insertStatement->execute();
$newsId = $dbPdo->lastInsertId();

//Notification versenden
$text = "Die Tagesaktuelle Info wurde erstellt";
newNotification("DAILY_NEWS", $newsId, $title, $text, $own_id, "CREATE");

echo json_encode(array("status" => "success", "message" => $text));
