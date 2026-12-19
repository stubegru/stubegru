import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import AbsenceModule from "./absence_module.js";


export default class AbsenceController {

    async init() {
        await this.refreshAbsenceList();
        setInterval(this.refreshAbsenceList, 1000 * 60 * 15); //Refresh view every 15 minutes
    }

    async refreshAbsenceList() {
        try {
            let list = await AbsenceModule.service.getAllAbsence();
            await AbsenceModule.view.renderListView(list);
        } catch (error) {
            Alert.alertError(error);
        }
    }

    handleAbsenceModalSubmit = async (event: SubmitEvent) => {
        try {
            event.preventDefault();
            Stubegru.utils.showButtonSpinner("#absence_modal_submit_button");
            let resp;
            const modal = AbsenceModule.view.modal;
            let absenceData = AbsenceModule.view.getModalFormData();

            if (modal.mode == "create") {
                resp = await AbsenceModule.service.createAbsence(absenceData);
            }
            if (modal.mode == "update") {
                let updateData = { ...absenceData, id: modal.recordId };
                resp = await AbsenceModule.service.updateAbsence(updateData);
            }

            Alert.alertResp(resp, "Tagesaktuelle Infos");
            await this.refreshAbsenceList();
            AbsenceModule.view.modal.hide();
        } catch (error) {
            Alert.alertError(error);
        } finally {
            Stubegru.utils.removeButtonSpinner("#absence_modal_submit_button");
        }
    }

    async handleDeleteAbsence(absenceId: string) {
        try {
            let confirmResp = await Alert.confirmDelete("Abwesenheit löschen", "Soll diese Abwesenheit wirklich gelöscht werden?");
            if (confirmResp != true) { return; }
            let resp = await AbsenceModule.service.deleteAbsence(absenceId) as StubegruHttpResponse;
            AbsenceModule.controller.refreshAbsenceList();
            Alert.alertResp(resp);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showAbsenceModalForUpdate(absenceId: string) {
        try {
            let absence = await AbsenceModule.service.getAbsence(absenceId);
            AbsenceModule.view.setModalFormData(absence);
            AbsenceModule.view.modal.showForUpdate( absenceId);
        }
        catch (error) { Alert.alertError(error); }
    }

    async showAbsenceModalForCreate() {
        try {
            AbsenceModule.view.modal.showForCreate();
        }
        catch (error) { Alert.alertError(error); }
    }
}
