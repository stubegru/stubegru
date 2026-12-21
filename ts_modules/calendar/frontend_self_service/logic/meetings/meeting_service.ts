import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../../../components/stubegru_core/logic/stubegru_fetch.js";
import { StubegruUser } from "../../../../../components/user_utils/user_utils.js";
import { MeetingBlockResponse, SelfServiceMeeting } from "../calendar_module.js";

export default class MeetingService {

    async getAdvisorList() {
        return await Stubegru.fetch.getJson("ts_modules/calendar/backend/meetings/get_advisors_self_service.php") as StubegruUser[];
    }

    async getMeeting(meetingId: string) {
        let meetingList = await Stubegru.fetch.getJson("ts_modules/calendar/backend/meetings/get_meetings_self_service.php", { meetingId: meetingId }) as SelfServiceMeeting[];
        return meetingList[0];
    }

    async getAllMeeting() {
        return await Stubegru.fetch.getJson("ts_modules/calendar/backend/meetings/get_meetings_self_service.php") as SelfServiceMeeting[];
    }

    async isMeetingBlock(meetingId: string) {
        let resp = await Stubegru.fetch.postJson("ts_modules/calendar/backend/meetings/is_meeting_block.php", { meetingId: meetingId }) as MeetingBlockResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async setMeetingBlock(meetingId: string, blockMeeting: boolean | number) {
        blockMeeting = blockMeeting ? 1 : 0;
        let resp = await Stubegru.fetch.postJson("ts_modules/calendar/backend/meetings/set_meeting_block.php", { meetingId: meetingId, blockMeeting: blockMeeting }) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }
}


