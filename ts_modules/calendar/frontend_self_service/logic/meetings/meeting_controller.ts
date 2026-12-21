import Alert from '../../../../../components/alert/alert.js';
import CalendarModule, { SelfServiceMeeting } from '../calendar_module.js';

export default class MeetingController {


    async init() {
        await this.refreshMeetingList();
        setInterval(this.refreshMeetingList, 1000 * 60 * 5); //Refresh meetingList every 5 minutes
    }

    async refreshMeetingList() {
        const meetingList = await CalendarModule.meetingService.getAllMeeting();
        CalendarModule.state.meetingList = meetingList;
        CalendarModule.calendarView.renderMeetings(meetingList);
    }

    async clickOnMeetingHandler(meetingId: string) {
        try {
            let meeting = await CalendarModule.meetingService.getMeeting(meetingId);
            this.openFreeMeeting(meeting.id);
        } catch (error) {
            Alert.alert({
                text: "Dieser Termin kann aktuell nicht gebucht werden.",
                title: "Termin nicht verfügbar",
                mode: 'alert',
                type: "error"
            })
        }
    }


    openFreeMeeting = async (meetingId: string) => {
        let m = CalendarModule.meetingView;

        m.modal.show();
        m.setModalTitle("Termindetails");
        await m.resetAllForms();

        const meeting = await CalendarModule.meetingService.getMeeting(meetingId);
        m.setMeetingDetailData(meeting);

        let resp = await CalendarModule.meetingService.isMeetingBlock(meetingId);
        let isUnblocked = !resp.isBlocked;
        m.enableDetailMeetingForm(false);
        CalendarModule.meetingClientView.showAssignButtons(isUnblocked, false, false, false);
        CalendarModule.meetingClientView.setClientVisible(false);

        if (resp.isBlocked) {
            m.setInfoAlert(`Dieser Termin ist gerade von einer anderen Person ausgewählt worden. Daher kann dieser Termin aktuell nicht vergeben werden. Bitte buchen Sie einen anderen Termin oder versuchen Sie es zu einem späteren Zeitpunkt nochmal!`);
            await this.refreshMeetingList();
            return;
        }

        CalendarModule.meetingClientView.setAssignAssignButtonEvent(() => {
            CalendarModule.meetingClientController.openMeetingForAssignment(meetingId);
        });

    }



}