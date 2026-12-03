import Stubegru from '../../../components/stubegru_core/logic/stubegru.js';
import { StubegruUser } from '../../../components/user_utils/user_utils.js';
import TelephoneNoteModule, { TelephoneNoteObject } from "./telephone_note_module.js";



export default class TelephoneNoteView {

    form: HTMLFormElement;

    constructor() {
        this.form = document.querySelector('#telephone_note_form') as HTMLFormElement;
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            TelephoneNoteModule.controller.handleSendTelephoneNote();
        });

        this.resetForm();
    }


    resetForm = () => {
        this.form.reset();
    }

    getFormData(): TelephoneNoteObject {
        return {
            name: document.querySelector<HTMLInputElement>("#telephone_note_form_name").value,
            studentId: document.querySelector<HTMLInputElement>("#telephone_note_form_student_id").value,
            phone: document.querySelector<HTMLInputElement>("#telephone_note_form_phone").value,
            mail: document.querySelector<HTMLInputElement>("#telephone_note_form_mail").value,
            note: document.querySelector<HTMLInputElement>("#telephone_note_form_note").value,
            recipient: document.querySelector<HTMLInputElement>("#telephone_note_form_recipients").value,
            issue: document.querySelector<HTMLInputElement>("#telephone_note_form_issue").value
        }
    }

    setRecipientsList(userList: StubegruUser[]) {
        let html = "<option value=''>Bitte wählen...</option>"
        for (const user of userList) {
            html += `<option value="${user.mail}">${user.name}</option>`;
        }
        document.querySelector("#telephone_note_form_recipients").innerHTML = html;
    }

}