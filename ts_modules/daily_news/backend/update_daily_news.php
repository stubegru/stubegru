<?php
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("DAILY_NEWS_WRITE");
require_once "$BASE_PATH/modules/notifications/notification_system.php";
$INCLUDED_IN_SCRIPT = true;
require_once "$BASE_PATH/utils/constants.php";

$own_id = $_SESSION["id"];

$newsId = $_POST["id"];
$title = $_POST["title"];
$message = $_POST["message"];
$start = $_POST["start"];
$end = $_POST["end"];
$priority = $_POST["priority"];

$updateStatement = $dbPdo->prepare("UPDATE `daily_news` SET `title`=:title, `message`=:message, `start`=:start, `end`=:end, `priority`=:priority, `lastEdit`= CURRENT_TIMESTAMP() WHERE id=:newsId;");
$updateStatement->bindValue(':title', $title);
$updateStatement->bindValue(':message', $message);
$updateStatement->bindValue(':start', $start);
$updateStatement->bindValue(':end', $end);
$updateStatement->bindValue(':priority', $priority);
$updateStatement->bindValue(':newsId', $newsId);
$updateStatement->execute();

//Notification versenden
$text = "Die Tagesaktuelle Info wurde überarbeitet";
newNotification("DAILY_NEWS", $newsId, $title, $text, $own_id, "UPDATE");

echo json_encode(array("status" => "success", "message" => $text));
