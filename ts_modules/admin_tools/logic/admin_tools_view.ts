import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import AdminToolsModule, { CronjobMailObject, MailLogObject } from "./admin_tools_module.js";

export default class AdminToolsView {

    init() {
        this.initMailLogTable();
        this.initCronjobMailTable();

        document.querySelector("#admin_tools_execute_cronjob_button").addEventListener("click", AdminToolsModule.controller.handleExecuteCronjob);
        document.querySelector("#mailLogKeepMails").innerHTML = `${stubegru.constants.CUSTOM_CONFIG.mailLogKeepDays} Tagen`;
    }

    async renderCronjobMailTable(mailList:CronjobMailObject[]) {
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

        //Add table data and refresh
        this.admin_tools_cronjob_mail_table.setData(tableDataList, null);

        //Keep sorting state consistent (the table plugin does not care about this...)
        let sort = this.admin_tools_cronjob_mail_table._sorting;
        sort.currentCol = sort.currentCol == '' ? "date" : sort.currentCol;
        sort.dir = sort.dir == '' ? "asc" : (sort.dir == "asc" ? "desc" : "asc"); //<-- Yes, this looks ugly, but the sorting logic of this table-plugin is really crazy :D
        this.admin_tools_cronjob_mail_table.sortData(sort.currentCol, sort.dir);
    }

    initCronjobMailTable() {
        let tableOptions = {
            data: [],
            columns: {
                "date": "Geplantes Datum",
                "recipient": "Empfänger",
                "subject": "Betreff",
                "attachmentName": "Anhang",
                "type": "Typ",
                "action": ""
            },
            rowsPerPage: 10,
            pagination: true,
            nextText: "<i class='fas fa-angle-right'>",
            prevText: "<i class='fas fa-angle-left'>",
            searchField: document.getElementById("admin_tools_cronjob_mail_filter"),
            tableDidUpdate: AdminTools.registerCronjobMailDeleteButtons
        };

        //@ts-expect-error
        AdminTools.admin_tools_cronjob_mail_table = $('#admin_tools_cronjob_mail_table').tableSortable(tableOptions);

        //Register clear filter button
        document.querySelector("#admin_tools_cronjob_mail_clear_filter_button").addEventListener("click", () => {
            document.querySelector("#admin_tools_cronjob_mail_filter").value = "";
            document.querySelector("#admin_tools_cronjob_mail_filter").dispatchEvent(new Event("input"));
        })
    }








    async renderMailLogTable(logList :MailLogObject[]) {
        let tableDataList = [];
        let userList = await stubegru.modules.userUtils.getAllUsers();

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

        //Add table data and refresh
        AdminTools.admin_tools_mail_log_table.setData(tableDataList, null);

        //Keep sorting state consistent (the table plugin does not care about this...)
        let sort = AdminTools.admin_tools_mail_log_table._sorting;
        sort.currentCol = sort.currentCol == '' ? "timestamp" : sort.currentCol;
        sort.dir = sort.dir == '' ? "asc" : (sort.dir == "asc" ? "desc" : "asc"); //<-- Yes, this looks ugly, but the sorting logic of this table-plugin is really crazy :D
        AdminTools.admin_tools_mail_log_table.sortData(sort.currentCol, sort.dir);
    }

    initMailLogTable() {
        let tableOptions = {
            data: [],
            columns: {
                "timestamp": "Datum",
                "recipient": "Empfänger",
                "subject": "Betreff",
                "attachmentName": "Anhang",
                "status": "Status",
                "initiator": "Absender",
                "mailMethod": "Protokoll"
            },
            rowsPerPage: 10,
            pagination: true,
            nextText: "<i class='fas fa-angle-right'>",
            prevText: "<i class='fas fa-angle-left'>",
            searchField: document.getElementById("admin_tools_mail_log_filter"),
        };

        //@ts-expect-error
        AdminTools.admin_tools_mail_log_table = $('#admin_tools_mail_log_table').tableSortable(tableOptions);

        //Register clear filter button
        document.querySelector("#admin_tools_mail_log_clear_filter_button").addEventListener("click", () => {
            document.querySelector("#admin_tools_mail_log_filter").value = "";
            document.querySelector("#admin_tools_mail_log_filter").dispatchEvent(new Event("input"));
        })
    }



    registerCronjobMailDeleteButtons() {
        document.querySelectorAll(".cronjob-mail-delete-button").forEach((elem) => {
            let mailId = elem.getAttribute("data-mail-id");
            elem.addEventListener("click", () => AdminTools.deleteCronjobMail(mailId));
        })
    }

    showCronjobOutput(text: string) {
        document.querySelector("#admin_tools_cronjob_log").innerHTML = text;
        Stubegru.dom.show("#admin_tools_cronjob_log");
    }

}