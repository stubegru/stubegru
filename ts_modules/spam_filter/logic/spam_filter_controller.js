import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import SpamFilterModule from "./spam_filter_module.js";
export default class SpamFilterController {
    async init() {
        await this.refreshSpamFilterList();
    }
    async refreshSpamFilterList() {
        try {
            let spamfilterList = await SpamFilterModule.service.getAllSpamFilter();
            SpamFilterModule.view.updateListView(spamfilterList);
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    async handleSpamFilterDelete(spamfilterId) {
        try {
            let confirmResp = await Alert.confirmDelete("Spam Filter löschen", "Möchtest du diesen Filter wirklich löschen?");
            if (confirmResp != true) {
                return;
            }
            let resp = await SpamFilterModule.service.deleteSpamFilter(spamfilterId);
            Alert.alertResp(resp, "Spam Filter");
            await this.refreshSpamFilterList();
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    handleSpamFilterModalSubmit = async (event) => {
        try {
            event.preventDefault();
            Stubegru.utils.showButtonSpinner("#spam_filter_modal_submit_button");
            let resp;
            const modal = SpamFilterModule.view.modal;
            SpamFilterModule.view.checkForRequiredFilterAttribute();
            let spamfilterData = SpamFilterModule.view.getModalFormData();
            if (modal.mode == "create") {
                resp = await SpamFilterModule.service.createSpamFilter(spamfilterData);
            }
            if (modal.mode == "update") {
                let updateData = { ...spamfilterData, id: modal.recordId };
                resp = await SpamFilterModule.service.updateSpamFilter(updateData);
            }
            Alert.alertResp(resp, "Spam Filter");
            await this.refreshSpamFilterList();
            SpamFilterModule.view.modal.hide();
        }
        catch (error) {
            Alert.alertError(error);
        }
        finally {
            Stubegru.utils.removeButtonSpinner("#spam_filter_modal_submit_button");
        }
    };
    async showSpamFilterModalForUpdate(spamfilterId) {
        try {
            const spamfilterData = await SpamFilterModule.service.getSpamFilter(spamfilterId);
            SpamFilterModule.view.setModalFormData(spamfilterData);
            SpamFilterModule.view.setFooterInfoVisibility(true);
            SpamFilterModule.view.modal.showWithState("update", spamfilterId);
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    async showSpamFilterModalForCreate() {
        try {
            SpamFilterModule.view.setFooterInfoVisibility(false);
            SpamFilterModule.view.modal.showWithState("create");
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
}
