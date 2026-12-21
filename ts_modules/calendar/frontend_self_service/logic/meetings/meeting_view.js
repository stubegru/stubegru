import Alert from "../../../../../components/alert/alert.js";
import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import StubegruModal from "../../../../../components/stubegru_core/logic/stubegru_modal.js";
import CalendarModule from "../calendar_module.js";
class MeetingView {
    static channelDescriptions = {
        "personally": "Persönlich vor Ort",
        "phone": "Telefon",
        "webmeeting": "Webmeeting",
        "digital": "Nur digital (Fon + Web)",
        "all": "Persönlich, Telefon oder Webmeeting",
    };
    modal;
    async init() {
        this.modal = new StubegruModal("#calendar_self_service_meeting_detail_view_modal");
        this.setUnsavedChanges(false);
        //ask for unsaved changes
        this.modal.addEventListener('hide.bs.modal', this.askForUnsavedChanges);
        //Reset modal forms on hide event
        this.modal.addEventListener('hidden.bs.modal', this.resetAllForms);
    }
    askForUnsavedChanges() {
        if (!CalendarModule.state.unsavedChanges) {
            return true;
        }
        return confirm("Es gibt ungesicherte Änderungen. Soll das Formular wirklich geschlossen werden?");
    }
    setUnsavedChanges(hasUnsavedChanges) {
        CalendarModule.state.unsavedChanges = hasUnsavedChanges;
        document.querySelector("#calendar_modal_changes_info").innerHTML = hasUnsavedChanges ?
            `<i class="fas fa-circle" style="color: #d9534f"></i> Ungesicherte Änderungen` :
            `<i class="fas fa-circle" style="color: #5cb85c"></i> Alle Änderungen gespeichert`;
    }
    setModalTitle(title) {
        document.querySelector("#calendar_self_service_meeting_detail_view_title").innerHTML = title;
    }
    /**
     * Resets the meetingDetail-, client-, room- and templateForm
     * Hides the info alert
     * Clear all buttons event listeners
     */
    resetAllForms = async () => {
        await this.resetMeetingDetailForm();
        CalendarModule.meetingClientView.resetClientForm();
        this.setInfoAlert("");
        Stubegru.dom.removeEventListener(".calendar-footer-button");
        Stubegru.dom.removeEventListener(".calendar-assign-button");
        Stubegru.dom.removeEventListener("#calendar_self_service_meeting_detail_form", "submit");
        this.setUnsavedChanges(false);
    };
    /**
     * Sets the text for the info alert in calendarModal.
     * Alert is hidden if the text is empty or not given
     * @param {string} text Text to be displayed in the alert (HTML allowed)
     */
    setInfoAlert(text) {
        Stubegru.dom.setVisibility("#meeting_modal_info_alert", text && text.length > 0);
        document.querySelector("#meeting_modal_info_alert").innerHTML = `<i class="fas fa-info-circle"></i> ${text}`;
    }
    /**
    * Reset all inputs in the Calendar meeting detail form
    */
    resetMeetingDetailForm = async () => {
        document.querySelector('#calendar_self_service_meeting_detail_form').reset();
    };
    enableDetailMeetingForm(isEnabled) {
        document.querySelectorAll('.meeting-details').forEach(elem => elem.disabled = !isEnabled);
    }
    setMeetingDetailData(meeting) {
        document.querySelector('#calendar_self_service_meeting_detail_date').value = meeting.date;
        document.querySelector('#calendar_self_service_meeting_detail_start').value = meeting.start;
        document.querySelector('#calendar_self_service_meeting_detail_end').value = meeting.end;
        document.querySelector('#calendar_self_service_meeting_detail_title').value = meeting.title;
        document.querySelector('#calendar_self_service_meeting_detail_owner').value = meeting.owner;
        document.querySelector('#calendar_self_service_meeting_detail_channel').value = MeetingView.channelDescriptions[meeting.channel];
    }
    async showBlockError() {
        await Alert.alert({
            title: "Termin ist blockiert",
            text: `Dieser Termin ist gerade von einer anderen Person ausgewählt worden. Daher kann dieser Termin aktuell nicht vergeben werden.`,
            type: "error"
        });
    }
}
export default MeetingView;
