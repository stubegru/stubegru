<?php
// Dieses Script löscht einen Tagesaktuelle Info und erstellt stattdessen einen Wiki Artikel mit diesem message
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/utils/auth_and_database.php";
permissionRequest("MOVE_TO_WIKI");
require_once "$BASE_PATH/modules/notifications/notification_system.php";

$own_id = $_SESSION['id'];
$newsId = $_POST["id"];

$toReturn = array();

//***Daten der Tagesaktuellen Info abrufen***
$selectStatement = $dbPdo->prepare("SELECT `title`, `message` FROM `daily_news` WHERE id=:newsId;");
$selectStatement->bindValue(':newsId', $newsId);
$selectStatement->execute();
$newsData = $selectStatement->fetch(PDO::FETCH_ASSOC);

$title = $newsData["title"];
$message = $newsData["message"];

//***Wiki Artikel erstellen***
//Prüfen, ob es schon einen Artikel mit dieser Überschrift gibt
$testStatement = $dbPdo->prepare("SELECT count(*) FROM `wiki_artikel` WHERE heading = :title");
$testStatement->bindValue(':title', $title);
$testStatement->execute();
$rowNumbers = $testStatement->fetchColumn();

if ($rowNumbers > 0) {
    $toReturn["status"] = "error";
    $toReturn["message"] = "Es existiert bereits ein Artikel mit dieser Überschrift.";
    echo json_encode($toReturn);
    exit;
}

$insertStatement = $dbPdo->prepare("INSERT INTO `wiki_artikel` (`heading`,`text`) VALUES (:title,:message);");
$insertStatement->bindValue(':title', $title);
$insertStatement->bindValue(':message', $message);
$insertStatement->execute();
$articleId = $dbPdo->lastInsertId();

//Tagesaktuelle Info löschen
$deleteStatement = $dbPdo->prepare("DELETE FROM `daily_news` WHERE id = :newsId;");
$deleteStatement->bindValue(':newsId', $newsId);
$deleteStatement->execute();

$wikiLink = getenv(("BASE_URL")) . "?view=wiki_show_article&artikel=$articleId";
$text = "Die Tagesaktuelle Info <b>'$title'</b> wurde gelöscht und in einen Wiki Artikel umgewandelt.<br>Der neue Wiki Artikel ist hier zu finden:<br><a href='$wikiLink'>$title</a>";
$notificationTitle = "Tagesaktuelle Info in Wiki Artikel umgewandelt";
newNotification("MOVE_TO_WIKI", $articleId, $notificationTitle, $text, $own_id, "UPDATE");

$toReturn["status"] = "success";
$toReturn["message"] = $text;
$toReturn["title"] = $notificationTitle;
$toReturn["articleId"] = $articleId;
$toReturn["mode"] = "alert";


echo json_encode($toReturn);
