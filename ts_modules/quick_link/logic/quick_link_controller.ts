import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import QuickLinkModule, { QuickLinkObject } from "./quick_link_module.js";


export default class QuickLinkController {

    async init() {
        await this.refreshQuickLinkList();
    }

    async refreshQuickLinkList() {
        try {
            let list = await QuickLinkModule.service.getAllQuickLink();
            await QuickLinkModule.view.renderListView(list);
        } catch (error) {
            Alert.alertError(error);
        }
    }

     handleQuickLinkModalSubmit = async (event:SubmitEvent) => {
        try {
            event.preventDefault();
            Stubegru.utils.showButtonSpinner("#quick_link_modal_submit_button");
            let resp;
            const modal = QuickLinkModule.view.modal;
            let quickLinkData = QuickLinkModule.view.getModalFormData();

            if (modal.mode == "create") {
                resp = await QuickLinkModule.service.createQuickLink(quickLinkData);
            }
            if (modal.mode == "update") {
                let updateData = { ...quickLinkData, id: modal.recordId};
                resp = await QuickLinkModule.service.updateQuickLink(updateData);
            }

            Alert.alertResp(resp, "Quicklink");
            await this.refreshQuickLinkList();
            QuickLinkModule.view.modal.hide();
        } catch (error) {
            Alert.alertError(error);
        } finally {
            Stubegru.utils.removeButtonSpinner("#quick_link_modal_submit_button");
        }
    }

    async handleDeleteQuickLink(quickLinkId: string) {
        try {
            let confirmResp = await Alert.confirmDelete("Quicklink löschen", "Soll dieser Quicklink wirklich gelöscht werden?");
            if (confirmResp != true) { return; }
            let resp = await QuickLinkModule.service.deleteQuickLink(quickLinkId) as StubegruHttpResponse;
            QuickLinkModule.controller.refreshQuickLinkList();
            Alert.alertResp(resp);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showQuickLinkModalForUpdate(quickLinkId: string) {
        try {
            let quickLink = await QuickLinkModule.service.getQuickLink(quickLinkId);
            QuickLinkModule.view.setModalFormData(quickLink);
            QuickLinkModule.view.modal.showWithState("update",quickLinkId);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showQuickLinkModalForCreate() {
        try {
            QuickLinkModule.view.modal.showWithState("create");
        }
        catch (error) { Alert.alertError(error); }
    }
}
