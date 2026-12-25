import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { TableSortable } from "../../../components/table-sortable/table_sortable_ts_wrapper.js";
import UserUtils from "../../../components/user_utils/user_utils.js";
import AdminToolsModule, { CronjobMailObject, MailLogObject } from "./admin_tools_module.js";

export default class AdminToolsView {

    cronjobMailTable: TableSortable;
    mailLogTable: TableSortable;

    init() {
        this.initCronjobMailTable();
        this.initMailLogTable();

        document.querySelector("#admin_tools_execute_cronjob_button").addEventListener("click", AdminToolsModule.controller.handleExecuteCronjob);
        document.querySelector("#admin_tools_mail_log_keep_days_label").innerHTML = `${Stubegru.constants.CUSTOM_CONFIG.mailLogKeepDays} Tagen`;
    }


    initCronjobMailTable() {
        const columns = {
            "date": "Geplantes Datum",
            "recipient": "Empfänger",
            "subject": "Betreff",
            "attachmentName": "Anhang",
            "type": "Typ",
            "action": ""
        };
        const tableSelector = '#admin_tools_cronjob_mail_table';
        const searchField = "#admin_tools_cronjob_mail_filter";
        const clearSearchButton = "#admin_tools_cronjob_mail_clear_filter_button";

        this.cronjobMailTable = new TableSortable(tableSelector, columns, searchField, clearSearchButton, this.registerCronjobMailDeleteButtons);
    }

    async renderCronjobMailTable(mailList: CronjobMailObject[]) {
        let tableDataList = [];

        for (const mail of mailList) {

            let actionButtons = `<button class="btn btn-danger cronjob-mail-delete-button pull-right" type="button" data-mail-id="${mail.id}" title="Diese Mail löschen und nicht versenden"><i class="fas fa-trash-alt"></i> Löschen</button>`;

            tableDataList.push({
                "date": mail.date,
                "recipient": mail.recipient,
                "subject": mail.subject,
                "attachmentName": mail.attachmentName,
                "type": mail.type,
                "action": actionButtons
            });
        }

        this.cronjobMailTable.update(tableDataList, "date");
    }


    registerCronjobMailDeleteButtons() {
        document.querySelectorAll(".cronjob-mail-delete-button").forEach((elem) => {
            let mailId = elem.getAttribute("data-mail-id");
            elem.addEventListener("click", () => AdminToolsModule.controller.handleDeleteCronjobMail(mailId));
        })
    }

    showCronjobOutput(text: string) {
        document.querySelector("#admin_tools_cronjob_log").innerHTML = text;
        Stubegru.dom.show("#admin_tools_cronjob_log");
    }


    initMailLogTable() {
        const columns = {
            "timestamp": "Datum",
            "recipient": "Empfänger",
            "subject": "Betreff",
            "attachmentName": "Anhang",
            "status": "Status",
            "initiator": "Absender",
            "mailMethod": "Protokoll"
        };
        const tableSelector = '#admin_tools_mail_log_table';
        const searchInput = "#admin_tools_mail_log_filter";
        const searchClearButton = "#admin_tools_mail_log_clear_filter_button";

        this.mailLogTable = new TableSortable(tableSelector, columns, searchInput, searchClearButton);
    }

    async renderMailLogTable(logList: MailLogObject[]) {
        let tableDataList = [];
        let userList = await UserUtils.getAllUsers();

        for (const mail of logList) {
            let status = `<span class="label label-${mail.status == "OK" ? "success" : "danger"}">${mail.status}</span>`;
            let userName = (mail.initiator > 0) ? userList[mail.initiator].name : "Stubegru System";

            tableDataList.push({
                "timestamp": mail.timestamp,
                "recipient": mail.recipient,
                "subject": mail.subject,
                "attachmentName": mail.attachmentName,
                "status": status,
                "initiator": userName,
                "mailMethod": `<span class="label label-info">${mail.mailMethod}</span>`
            });
        }

        this.mailLogTable.update(tableDataList, "timestamp");
    }

}