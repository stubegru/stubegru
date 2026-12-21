import { StubegruHttpResponse } from "../../../../components/stubegru_core/logic/stubegru_fetch.js";
import CalendarView from "./calendar/calendar_view.js";
import MeetingClientController from "./meeting_clients/meeting_client_controller.js";
import MeetingClientService from "./meeting_clients/meeting_client_service.js";
import MeetingClientView from "./meeting_clients/meeting_client_view.js";
import MeetingController from "./meetings/meeting_controller.js";
import MeetingService from "./meetings/meeting_service.js";
import MeetingView from "./meetings/meeting_view.js";

export default class CalendarModule {

    static state = {
        unsavedChanges: false as boolean,
        meetingList: [] as SelfServiceMeeting[],
    }

    static meetingService: MeetingService;
    static meetingClientService: MeetingClientService;

    static calendarView: CalendarView;
    static meetingView: MeetingView;
    static meetingClientView: MeetingClientView;

    static meetingController: MeetingController;
    static meetingClientController: MeetingClientController;



    static async init() {
        CalendarModule.meetingService = new MeetingService();
        CalendarModule.meetingClientService = new MeetingClientService();

        CalendarModule.calendarView = new CalendarView();
        CalendarModule.meetingView = new MeetingView();
        CalendarModule.meetingClientView = new MeetingClientView();

        CalendarModule.meetingController = new MeetingController();
        CalendarModule.meetingClientController = new MeetingClientController();

        await CalendarModule.calendarView.init();

        await CalendarModule.meetingView.init();
        await CalendarModule.meetingClientView.init();

        await CalendarModule.meetingController.init();
        await CalendarModule.meetingClientController.init();

    }
}

await CalendarModule.init();



export interface MeetingBlockResponse extends StubegruHttpResponse {
    isBlocked: boolean;
    blockId?: string;
    blockName?: string;
}

export interface SelfServiceMeeting {
    id: string;
    date: string;
    owner: string;
    ownerId: string;
    room?: string;
    start: string;
    end: string;
    title: string;
    channel: string;
    isAssigned?: boolean;
    filterAssignState?: string;
}

export interface AssignFeedback {
    status: string;
    message?: string;
}

export interface ClientMailAssignFeedback extends AssignFeedback {
    content: string;
    address: string;
    ics: string;
}

export interface AssignClientResponse extends StubegruHttpResponse {
    advisorMail: AssignFeedback;
    assign: AssignFeedback;
    clientData: AssignFeedback;
    clientMail: ClientMailAssignFeedback;
    survey: AssignFeedback;
}

export interface MeetingClientAssignData extends MeetingClient {
    meetingId: string;
}

export interface MeetingClient {
    id: string;
    name: string;
    gender: string | null;
    mail: string;
    phone: string;
    channel: string;
    formular: string;
    description: string;
    dateId: string;
}








