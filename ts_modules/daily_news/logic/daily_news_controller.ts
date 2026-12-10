import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import DailyNewsModule from "./daily_news_module.js";


export default class DailyNewsController {
    async init() {
        await this.refreshDailyNewsList();
    }

    async refreshDailyNewsList() {
        try {
            let dailyNewsList = await DailyNewsModule.service.getAllDailyNews();
            DailyNewsModule.view.renderListView(dailyNewsList);
        } catch (error) {
            Alert.alertError(error);
        }
    }


    handleDailyNewsModalSubmit = async (event: SubmitEvent) => {
        try {
            event.preventDefault();
            Stubegru.utils.showButtonSpinner("#daily_news_modal_submit_button");
            let resp;
            const modal = DailyNewsModule.view.modal;
            let dailyNewsData = DailyNewsModule.view.getModalFormData();

            if (modal.mode == "create") {
                resp = await DailyNewsModule.service.createDailyNews(dailyNewsData);
            }
            if (modal.mode == "update") {
                let updateData = { ...dailyNewsData, id: modal.recordId };
                resp = await DailyNewsModule.service.updateDailyNews(updateData);
            }

            Alert.alertResp(resp, "Tagesaktuelle Infos");
            await this.refreshDailyNewsList();
            DailyNewsModule.view.modal.hide();
        } catch (error) {
            Alert.alertError(error);
        } finally {
            Stubegru.utils.removeButtonSpinner("#daily_news_modal_submit_button");
        }
    }


    async handleDailyNewsDelete(dailyNewsId) {
        let resp;
        try {
            let confirmResp = await Alert.confirmDelete("Nachricht löschen", "Soll die Nachricht wirklich gelöscht werden?");
            if (confirmResp != true) { return; }
            resp = await DailyNewsModule.service.deleteDailyNews(dailyNewsId) as StubegruHttpResponse;
            DailyNewsModule.controller.refreshDailyNewsList();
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
            resp = await DailyNewsModule.service.moveDailyNewsToWiki(dailyNewsId) as StubegruHttpResponse;
            await DailyNewsModule.controller.refreshDailyNewsList();
            setTimeout(() => Alert.alertResp(resp), 500); //Set Timeout so wait until the last alert is closed //CLEAN_CODE: Make pretty with promises (needs Sweetalert v2)
        }
        catch (error) { setTimeout(() => Alert.alertError(error), 500); } //CLEAN_CODE: Make pretty with promises (needs Sweetalert v2)
    }

    async showDailyNewsModalForUpdate(dailyNewsId: string) {
        try {
            let dailyNews = await DailyNewsModule.service.getDailyNews(dailyNewsId);
            DailyNewsModule.view.setModalFormData(dailyNews);
            DailyNewsModule.view.modal.showWithState("update", dailyNewsId);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showDailyNewsModalForCreate() {
        try {
            DailyNewsModule.view.modal.showWithState("create");
        }
        catch (error) { Alert.alertError(error); }
    }
}
