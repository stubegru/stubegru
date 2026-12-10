import StubegruModal from '../../../components/stubegru_core/logic/stubegru_modal.js';
import UserUtils from '../../../components/user_utils/user_utils.js';
import QuickLinkModule, { QuickLinkObject } from "./quick_link_module.js";



export default class QuickLinkView {
    modal: StubegruModal;
    modalForm: HTMLFormElement;

    constructor() {

        this.modal = new StubegruModal('#quick_link_modal');
        this.modal.addEventListener("hide.bs.modal", this.resetModalForm);

        document.querySelector("#quick_link_create_button").addEventListener("click", QuickLinkModule.controller.showQuickLinkModalForCreate);

        this.modalForm = document.querySelector<HTMLFormElement>('#quick_link_modal_form');
        this.modalForm.addEventListener("submit", QuickLinkModule.controller.handleQuickLinkModalSubmit);

        this.resetModalForm();
    }


    resetModalForm = () => {
        this.modalForm.reset();
    }


    setModalFormData(quickLink: QuickLinkObject) {
        document.querySelector<HTMLInputElement>("#quick_link_modal_form_title").value = quickLink.title;
        document.querySelector<HTMLInputElement>("#quick_link_modal_form_url").value = quickLink.url;
    }

    getModalFormData(): Omit<QuickLinkObject,"id"> {
        return {
            title: document.querySelector<HTMLInputElement>('#quick_link_modal_form_title').value,
            url: document.querySelector<HTMLInputElement>('#quick_link_modal_form_url').value,
        }
    }

    async renderListView(quickLinkList: QuickLinkObject[]) {

        let html = "";

        for (let l of quickLinkList) {
            html += `
                <tr class="quick-link-row text-primary" data-quick-link-url="${l.url}" style="cursor: pointer;">
                    <td style="font-size: 1.15em; vertical-align: middle;">
                        <i class="fas fa-arrow-right"></i>&nbsp; ${l.title}
                    </td>
                    <td>
                            <button class="btn btn-default quick-link-edit-button permission-QUICK_LINK_WRITE permission-required" data-quick-link-id="${l.id}">
                                <i class="fas fa-pencil-alt"></i>&nbsp; Bearbeiten
                            </button>
                    </td>
                    <td>
                            <button class="btn btn-danger quick-link-delete-button permission-QUICK_LINK_WRITE permission-required" data-quick-link-id="${l.id}">
                                <i class="far fa-trash-alt"></i>&nbsp; Löschen
                            </button>
                    </td>
                </tr>
            `;
        }

        document.querySelector("#quick_link_container").innerHTML = `
            <table class="table table-condensed table-hover" style="margin-bottom: 0;">
                <tbody>
                    ${html}
                </tbody>
            </table>
        `;
        UserUtils.updateAdminElements();
        this.registerButtonEvents();
    }

    registerButtonEvents() {
        document.querySelectorAll<HTMLElement>(".quick-link-delete-button").forEach(elem => {
            const quickLinkId = elem.getAttribute("data-quick-link-id");
            elem.addEventListener("click", (event) => {
                event.stopPropagation();
                QuickLinkModule.controller.handleDeleteQuickLink(quickLinkId);
            });
        });
        document.querySelectorAll<HTMLElement>(".quick-link-edit-button").forEach(elem => {
            const quickLinkId = elem.getAttribute("data-quick-link-id");
            elem.addEventListener("click", (event) => {
                event.stopPropagation();
                QuickLinkModule.controller.showQuickLinkModalForUpdate(quickLinkId);
            });
        });
        document.querySelectorAll<HTMLElement>(".quick-link-row").forEach(elem => {
            const quickLinkUrl = elem.getAttribute("data-quick-link-url");
            elem.addEventListener("click", (event) => { window.open(quickLinkUrl, "_blank") });
        });
    }


}