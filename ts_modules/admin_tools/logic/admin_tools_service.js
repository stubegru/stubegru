import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
export default class AdminToolsService {
    async getAllCronjobMail() {
        return await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/get_cronjob_mails.php");
    }
    async executeCronjob() {
        let resp = await Stubegru.fetch.getText(`ts_modules/admin_tools/backend/execute_cronjob.php`);
        return resp;
    }
    async getAllMailLog() {
        return await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/get_mail_log.php");
    }
    async deleteCronjobMail(mailId) {
        const resp = await Stubegru.fetch.getJson("ts_modules/admin_tools/backend/delete_cronjob_mail.php", { id: mailId });
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
}
