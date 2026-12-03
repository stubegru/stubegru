import TelephoneNoteModule from "./telephone_note_module.js";
export default class TelephoneNoteView {
    form;
    constructor() {
        this.form = document.querySelector('#telephone_note_form');
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            TelephoneNoteModule.controller.handleSendTelephoneNote();
        });
        this.resetForm();
    }
    resetForm = () => {
        this.form.reset();
    };
    getFormData() {
        return {
            name: document.querySelector("#telephone_note_form_name").value,
            studentId: document.querySelector("#telephone_note_form_student_id").value,
            phone: document.querySelector("#telephone_note_form_phone").value,
            mail: document.querySelector("#telephone_note_form_mail").value,
            note: document.querySelector("#telephone_note_form_note").value,
            recipient: document.querySelector("#telephone_note_form_recipients").value,
            issue: document.querySelector("#telephone_note_form_issue").value
        };
    }
    setRecipientsList(userList) {
        let html = "<option value=''>Bitte wählen...</option>";
        for (const user of userList) {
            html += `<option value="${user.mail}">${user.name}</option>`;
        }
        document.querySelector("#telephone_note_form_recipients").innerHTML = html;
    }
}
