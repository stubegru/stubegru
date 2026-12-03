import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import UserUtils from "../../../../../components/user_utils/user_utils.js";
import CalendarModule from "../calendar_module.js";
import { MailTemplate } from "./mail_template_service.js";
import CKEditor from '../../../../../components/ckeditor/v4/ts_wrapper.js';

export default class MailTemplateView {

    richTextEditor: CKEditor;

    async init() {
        this.richTextEditor = new CKEditor("mail_template_editor", { height: "450px" });
        await this.showTemplateVariables(); //Show available template variables
        await this.initTemplateEditButtons();

        document.querySelectorAll<HTMLElement>(".meeting-template-input").forEach(elem => Stubegru.dom.addEventListener(elem, "change", () => CalendarModule.meetingView.setUnsavedChanges(true)));
    }

    /**
    * Reset all inputs in the Calendar meeting mail template form
    */
    resetTemplateForm() {
        let form = document.querySelector("#meeting_detail_mail_template_form") as HTMLFormElement;
        form.reset();
        this.richTextEditor.setData("");
    }

    setMailTemplateDropdown(templateList: MailTemplate[]) {
        let selectHtml = "<option value=''>Bitte wählen...</option>";
        let postHtml = "";
        for (const template of templateList) {
            const ownId = UserUtils.currentUser.id;
            const optionString = `<option value='${template.id}' title='${template.text}' id='templateSelectOption${template.id}'>${template.titel}</option>`
            if (ownId == template.ersteller) { //Add own entry at top
                selectHtml += optionString;
            } else {
                postHtml += optionString;
            }
        }
        selectHtml += postHtml;
        document.querySelector("#meeting_detail_mail_template").innerHTML = selectHtml;
    }

    async initTemplateEditButtons() {
        Stubegru.dom.addEventListener("#meeting_detail_edit_mail_template_button", "click", CalendarModule.mailTemplateController.showMailTemplateFormForUpdate);

        Stubegru.dom.addEventListener("#meeting_detail_new_mail_template_button", "click", CalendarModule.mailTemplateController.showMailTemplateFormForCreate);

        Stubegru.dom.addEventListener("#meeting_detail_mail_template_form", "submit", CalendarModule.mailTemplateController.saveMailTemplate);

        Stubegru.dom.addEventListener("#calendar_cancel_mail_template_button", "click", CalendarModule.mailTemplateController.cancelMailTemplateEdit);

        Stubegru.dom.addEventListener("#calendar_delete_mail_template_button", "click", CalendarModule.mailTemplateController.deleteMailTemplate);
    }

    private async showTemplateVariables() {
        const templateVariableList = await CalendarModule.mailTemplateService.getTemplateVariables();
        let templateVariableObject = {
            meeting: { title: "Termin", items: [] },
            room: { title: "Beratungsraum", items: [] },
            client: { title: "Kunde", items: [] },
            extra: { title: "Sonstiges", items: [] }
        };

        for (const t of templateVariableList) { templateVariableObject[t.category].items.push(t); }

        let varHtml = ``;
        for (const categoryId in templateVariableObject) {
            const category = templateVariableObject[categoryId];
            varHtml += `<h4><b>${category.title}</b></h4><ul style="padding-inline-start: 10px">`;
            for (const t of category.items) {
                varHtml += `<li>
                                <b>${t.placeholder}</b> <br>
                                <small>${t.description}</small>
                            </li>`;
            }
            varHtml += `</ul><br>`;
        }

        document.querySelector("#mail_template_variables_container").innerHTML = varHtml;
    }

    setTemplateFormVisible(isVisible: boolean) {
        Stubegru.dom.slideToState("#meeting_mail_template_form_container", isVisible);
    }

    getTemplateData() {
        let templateData = {} as MailTemplate;
        templateData.id = document.querySelector<HTMLInputElement>("#mail_template_id").value;
        templateData.titel = document.querySelector<HTMLInputElement>("#mail_template_title").value;
        templateData.betreff = document.querySelector<HTMLInputElement>("#mail_template_subject").value;
        templateData.text = this.richTextEditor.getData();
        return templateData;
    }

    setTemplateData(templateData: MailTemplate) {
        document.querySelector<HTMLInputElement>("#mail_template_id").value = templateData.id;
        document.querySelector<HTMLInputElement>("#mail_template_title").value = templateData.titel;
        document.querySelector<HTMLInputElement>("#mail_template_subject").value = templateData.betreff;
        this.richTextEditor.setData(templateData.text)
    }
}

