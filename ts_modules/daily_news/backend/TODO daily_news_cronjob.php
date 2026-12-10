<?php

$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/modules/cronjob/block_webserver_calls.php";
require_once "$BASE_PATH/modules/wiki/show_article/wikiword_helper.php";

unlinkBrokenWikiwordsNews();

//Lösche alle abgelaufenen Nachrichten (Aufräumen)
$dbPdo->query("DELETE FROM `daily_news` WHERE `end` < CURRENT_DATE();");


//TODO: Chekc this...
//Liste aller Nachrichten abrufen
$selectStatement = $dbPdo->prepare("SELECT `id`, `title`, `message`, `priority`, `start`, `end`, `creationUser`, `lastEdit` FROM `daily_news` ORDER BY `priority` DESC, `start` DESC;");
$selectStatement->execute();
$resultList = $selectStatement->fetchAll(PDO::FETCH_ASSOC);

foreach ($resultList as $row) {
    //autolink wikiwords for each entry
    $row["message"] = autolinkWikiwords($row["id"], $row["message"], "DAILY_NEWS");
}
