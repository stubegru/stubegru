import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import { CronjobMailObject, MailLogObject } from "./admin_tools_module.js";

export default class AdminToolsService {

    async getAllCronjobMail() {
        return await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/get_cronjob_mails.php") as CronjobMailObject[];
    }

    async executeCronjob() {
        let resp = await Stubegru.fetch.getText(`ts_modules/admin_tools/backend/execute_cronjob.php`);
        return resp;
    }

    async getAllMailLog() {
        return await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/get_mail_log.php") as MailLogObject[];
    }

    async deleteCronjobMail(mailId: string) {
        const resp = await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/delete_cronjob_mail.php", { id: mailId }) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }
}