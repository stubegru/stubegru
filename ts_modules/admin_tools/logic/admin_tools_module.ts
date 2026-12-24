import AdminToolsController from "./admin_tools_controller.js";
import AdminToolsService from "./admin_tools_service.js";
import AdminToolsView from "./admin_tools_view.js";

export default class AdminToolsModule {

    admin_tools_mail_log_table;
    admin_tools_cronjob_mail_table;

    static state = {};

    static service: AdminToolsService;
    static controller: AdminToolsController;
    static view: AdminToolsView;

    static async init() {
        AdminToolsModule.service = new AdminToolsService();
        AdminToolsModule.controller = new AdminToolsController();
        AdminToolsModule.view = new AdminToolsView();

        await AdminToolsModule.view.init();
        await AdminToolsModule.controller.init();
    }

}

AdminToolsModule.init();

export interface CronjobMailObject {
    id: string;
    date: string;
    recipient: string;
    subject: string;
    attachmentName: string;
    type: string;
    reference: string;
}

export interface MailLogObject {
    id: string;
    timestamp: string;
    recipient: string;
    subject: string;
    attachmentName: string;
    status: string;
    initiator: number;
    mailMethod: string;
}
