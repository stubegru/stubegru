import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import DailyNewsModule from "./daily_news_module.js";


export default class DailyNewsController {
    async init() {
        await this.refreshListView();
    }

    getDailyNews(dailyNewsId: string) {
        return DailyNewsModule.dailyNewsList.find(elem => (elem.id == dailyNewsId));
    }

    async refreshDailyNewsList() {
        try {
            let list = await DailyNewsModule.service.getAll();
            DailyNewsModule.dailyNewsList = list;
            return list;
        } catch (error) {
            Alert.alertError(error);
        }
    }


    async refreshListView() {
        try {
            let list = await this.refreshDailyNewsList();
            await DailyNewsModule.view.renderListView(list);
        } catch (error) {
            Alert.alertError(error);
        }
    }

    async saveDailyNews() {
        let resp;
        try {
            let data = DailyNewsModule.view.getFormData();
            resp = await DailyNewsModule.service.update(data) as StubegruHttpResponse;
            DailyNewsModule.view.modal.hide();
            DailyNewsModule.controller.refreshListView();
            Alert.alertResp(resp);
        }
        catch (error) { Alert.alertError(error); }
    }

    async deleteDailyNews(dailyNewsId) {
        let resp;
        try {
            let confirmResp = await Alert.confirmDelete("Nachricht löschen", "Soll die Nachricht wirklich gelöscht werden?");
            if (confirmResp != true) { return; }
            resp = await DailyNewsModule.service.delete(dailyNewsId) as StubegruHttpResponse;
            DailyNewsModule.controller.refreshListView();
            Alert.alertResp(resp);
        }
        catch (error) { Alert.alertError(error); }
    }

    async moveDailyNewsToWiki(dailyNewsId) {
        let resp;
        try {
            const text = "Soll diese Tagesaktuelle Info wirklich in einen Wiki Artikel umgewandelt werden? Die Tagesaktuelle Info wird dadurch gelöscht.";
            let confirmResp = await Alert.confirm("In Wiki Artikel umwandeln?", text, "warning", "Umwandeln");
            if (confirmResp != true) { return; }
            resp = await DailyNewsModule.service.moveToWiki(dailyNewsId) as StubegruHttpResponse;
            await DailyNewsModule.controller.refreshListView();
            setTimeout(() => Alert.alertResp(resp), 500); //Set Timeout so wait until the last alert is closed //CLEAN_CODE: Make pretty with promises (needs Sweetalert v2)
        }
        catch (error) { setTimeout(() => Alert.alertError(error), 500); } //CLEAN_CODE: Make pretty with promises (needs Sweetalert v2)
    }

    async showDailyNewsModalForUpdate(dailyNewsId: string) {
        try {
            DailyNewsModule.view.modal.show();
            let dailyNews = this.getDailyNews(dailyNewsId);
            DailyNewsModule.view.setFormData(dailyNews);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showDailyNewsModalForCreate() {
        try {
            document.querySelector<HTMLInputElement>("#daily_news_id").value = "new";
            DailyNewsModule.view.modal.show();
        }
        catch (error) { Alert.alertError(error); }
    }
}
