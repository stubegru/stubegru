import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import AdminToolsModule from "./admin_tools_module.js";
export default class AdminToolsController {
    async init() {
        await this.refreshCronjobMailList();
        await this.refreshMailLogList();
    }
    async refreshCronjobMailList() {
        try {
            let cronjobMailList = await AdminToolsModule.service.getAllCronjobMail();
            AdminToolsModule.view.renderCronjobMailTable(cronjobMailList);
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    async refreshMailLogList() {
        try {
            let mailLogList = await AdminToolsModule.service.getAllMailLog();
            AdminToolsModule.view.renderMailLogTable(mailLogList);
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    handleExecuteCronjob = async () => {
        try {
            Stubegru.utils.showButtonSpinner("#admin_tools_execute_cronjob_button");
            let resp = await AdminToolsModule.service.executeCronjob();
            AdminToolsModule.view.showCronjobOutput(resp);
        }
        catch (error) {
            Alert.alertError(error);
        }
        finally {
            Stubegru.utils.removeButtonSpinner("#admin_tools_execute_cronjob_button");
        }
    };
    async handleDeleteCronjobMail(mailId) {
        let resp;
        try {
            let confirmResp = await Alert.confirmDelete("Vorgemerkte Mail löschen", "Soll diese Mail wirklich gelöscht und somit nicht versendet werden?");
            if (confirmResp != true) {
                return;
            }
            resp = await AdminToolsModule.service.deleteCronjobMail(mailId);
            this.refreshCronjobMailList();
            Alert.alertResp(resp);
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
}
