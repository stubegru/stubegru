<?php
$BASE_PATH = getenv("BASE_PATH");
require_once "$BASE_PATH/modules/cronjob/block_webserver_calls.php";
require_once "$BASE_PATH/modules/wiki/show_article/wikiword_helper.php";


//Lösche alle abgelaufenen Nachrichten (Aufräumen)
$deleteStatement = $dbPdo->prepare("DELETE FROM `daily_news` WHERE `end` < CURRENT_DATE();");
$deleteStatement->execute();
$deletedRows = $deleteStatement->rowCount();
echo "[Daily news cronjob] (1/2) Deleted $deletedRows expired daily news <br>";



//Prüft in allen Tagesaktuellen Infos, ob es Verlinkte Wikiwords gibt, deren Ziel nicht mehr existiert
//In solch einem Fall wird die Verlinkung aufgehoben und das Wikiword erschient als rotes, unverlinktes Wikiword
$selectStatement = $dbPdo->prepare("SELECT `id`, `message` FROM `daily_news`;");
$selectStatement->execute();
$resultList = $selectStatement->fetchAll(PDO::FETCH_ASSOC);

foreach ($resultList as $row) {
    $changesMade = false;
    $newsId = $row["id"];
    $newsText = $row["message"];
    //echo "<b>Checking Daily News $newsHeading [$newsId] for broken Wikiwords</b><br>";
    $newsText = preg_replace_callback($regexLinkedWikiwords, $checkWikiwordLink, $newsText);

    if ($changesMade) {
        echo ">>> Found broken wikiword in daily news with id $newsId. Update daily news with new text.<br>";
        $updateStatement = $dbPdo->prepare("UPDATE `daily_news` SET `message`=:newText WHERE `id` = :newsId;");
        $updateStatement->bindValue(':newText', $newsText);
        $updateStatement->bindValue(':newsId', $newsId);
        $updateStatement->execute();
    }

    autolinkWikiwords($newsId, $newsText, "DAILY_NEWS");
}
echo "[Daily news cronjob] (2/2) Checked all wikiwords in " . count($resultList) . " daily news.";

