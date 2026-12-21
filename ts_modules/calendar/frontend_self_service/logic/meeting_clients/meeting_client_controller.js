import Alert from "../../../../../components/alert/alert.js";
import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import CalendarModule from "../calendar_module.js";
export default class MeetingClientController {
    init() { }
    async openMeetingForAssignment(meetingId) {
        let m = CalendarModule.meetingView;
        let meeting;
        try {
            meeting = await CalendarModule.meetingService.getMeeting(meetingId);
            //Check for block 
            let resp = await CalendarModule.meetingService.isMeetingBlock(meeting.id);
            if (resp.isBlocked == true) {
                throw new Error("Meeting blocked");
            }
            //Not blocked => block now and continue
            let resp2 = await CalendarModule.meetingService.setMeetingBlock(meeting.id, true);
            CalendarModule.meetingView.modal.addEventListener('hidden.bs.modal.remove-block', () => {
                CalendarModule.meetingService.setMeetingBlock(meeting.id, false);
                Alert.alertSimple("Die Buchung des Termins wurde abgebrochen.");
                CalendarModule.meetingView.modal.removeEventListener('hidden.bs.modal.remove-block');
            });
        }
        catch (e) {
            m.showBlockError();
            await CalendarModule.meetingController.clickOnMeetingHandler(meetingId);
            await CalendarModule.meetingController.refreshMeetingList();
            return;
        }
        await m.resetAllForms();
        m.modal.show();
        m.setModalTitle("Termin buchen");
        CalendarModule.meetingClientView.setClientVisible(true);
        CalendarModule.meetingClientView.showAssignButtons(false, true, false, true);
        m.enableDetailMeetingForm(false);
        m.setMeetingDetailData(meeting);
        m.setInfoAlert("Der Termin wurde für Sie reserviert, bis Sie alle Daten eingetragen haben.<br> Falls Sie die Terminbuchung abbrechen möchten, nutzen Sie bitte unbedingt den <b>'Terminbuchung Abbrechen'</b> Button.");
        CalendarModule.meetingClientView.initClientChannelDropdown(meeting.channel);
        //Assign save button
        CalendarModule.meetingClientView.setAssignSaveButtonEvent(async () => {
            try {
                Stubegru.utils.showButtonSpinner("#calendar_self_service_meeting_assign_save_button");
                const clientData = CalendarModule.meetingClientView.getClientData();
                let resp = await CalendarModule.meetingClientService.assignClient(meetingId, clientData);
                CalendarModule.meetingClientView.showAssignmentFeedback(resp);
                await CalendarModule.meetingController.refreshMeetingList();
                m.setUnsavedChanges(false);
                CalendarModule.meetingView.modal.removeEventListener('hidden.bs.modal.remove-block');
                m.modal.hide();
            }
            catch (error) {
                Alert.alertError(error);
            }
            finally {
                Stubegru.utils.removeButtonSpinner("#calendar_self_service_meeting_assign_save_button");
            }
        });
        //Assign cancel button
        CalendarModule.meetingClientView.setAssignCancelButtonEvent(async () => {
            m.setUnsavedChanges(false);
            await CalendarModule.meetingService.setMeetingBlock(meeting.id, false);
            CalendarModule.meetingView.modal.removeEventListener('hidden.bs.modal.remove-block');
            CalendarModule.meetingController.openFreeMeeting(meetingId);
        });
    }
}
