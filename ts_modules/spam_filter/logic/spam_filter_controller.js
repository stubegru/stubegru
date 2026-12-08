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
    async handleSpamFilterUpdate(spamfilterId) {
        try {
            Stubegru.utils.showButtonSpinner("#spam_filter_modal_submit_button");
            SpamFilterModule.view.checkForRequiredFilterAttribute();
            let spamfilterData = SpamFilterModule.view.getModalFormData();
            spamfilterData.id = spamfilterId;
            const resp = await SpamFilterModule.service.updateSpamFilter(spamfilterData);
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
    }
    async handleSpamFilterCreate() {
        try {
            Stubegru.utils.showButtonSpinner("#spam_filter_modal_submit_button");
            SpamFilterModule.view.checkForRequiredFilterAttribute();
            let spamfilterData = SpamFilterModule.view.getModalFormData();
            const resp = await SpamFilterModule.service.createSpamFilter(spamfilterData);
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
    async showSpamFilterModalForUpdate(spamfilterId) {
        try {
            const spamfilterData = await SpamFilterModule.service.getSpamFilter(spamfilterId);
            SpamFilterModule.view.setModalFormData(spamfilterData);
            SpamFilterModule.view.setModalSubmitEvent(() => {
                SpamFilterModule.controller.handleSpamFilterUpdate(spamfilterId);
            });
            SpamFilterModule.view.setFooterInfoVisibility(true);
            SpamFilterModule.view.modal.show();
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
    async showSpamFilterModalForCreate() {
        try {
            SpamFilterModule.view.setModalSubmitEvent(() => {
                SpamFilterModule.controller.handleSpamFilterCreate();
            });
            SpamFilterModule.view.setFooterInfoVisibility(false);
            SpamFilterModule.view.modal.show();
        }
        catch (error) {
            Alert.alertError(error);
        }
    }
}
