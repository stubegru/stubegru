<?php
// Dieses Script löscht einen Nachricht
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("DAILY_NEWS_WRITE");
require_once "$BASE_PATH/modules/notifications/notification_system.php";
$INCLUDED_IN_SCRIPT = true;
require_once "$BASE_PATH/utils/constants.php";

$own_id = $_SESSION['id'];
$dailyNewsId = $_POST["id"];

$selectStatement = $dbPdo->prepare("SELECT `title`, `message` FROM `daily_news` WHERE id = :newsId;");
$selectStatement->bindValue(':newsId', $dailyNewsId);
$selectStatement->execute();
$row = $selectStatement->fetch(PDO::FETCH_ASSOC);

$title = $row["title"];
$message = $row["message"];

$deleteStatement = $dbPdo->prepare("DELETE FROM `daily_news` WHERE id = :newsId;");
$deleteStatement->bindValue(':newsId', $dailyNewsId);
$deleteStatement->execute();

//Notification versenden
$text = "Die Tagesaktuelle Info wurde gelöscht";
newNotification("DAILY_NEWS", $dailyNewsId, $title, $text, $own_id, "DELETE");

echo json_encode(array("status" => "success", "message" => "Tagesaktuelle Info '$title' wurde gelöscht."));
