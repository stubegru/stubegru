import { Modal } from '../../../components/bootstrap/v3/ts_wrapper.js';
import Stubegru from '../../../components/stubegru_core/logic/stubegru.js';
import StubegruToggle from '../../../components/stubegru_toggle/stubegru_toggle.js';
import { TableSortable } from '../../../components/table-sortable/ts_wrapper.js';
import { Permission } from '../../../components/user_utils/permission_request.js';
import { StubegruUser, StubegruUserWithPerm } from '../../../components/user_utils/user_utils.js';
import UserManagementModule, { UserListItem, UserManagementDataForUpdate, UserRole } from './user_management_module.js';



export default class UserManagementView {

    table: TableSortable;
    modal: Modal;
    modalForm: HTMLFormElement = document.querySelector("#user_management_modal_form") as HTMLFormElement;
    permissionToggles: Record<string, StubegruToggle> = {}

    async init() {

        this.modal = new Modal('#user_management_modal');
        this.modal.addEventListener("hide.bs.modal", this.resetModalForm);

        document.querySelector('#user_management_modal_form_role').addEventListener('change', this.onRoleSelect);

        let tableColumns = {
            id: "Id",
            name: "Name",
            mail: "Mail",
            account: "Accountname",
            roleText: "Rolle",
            actionButton: "",
        }
        let searchInput = document.querySelector<HTMLInputElement>("#user_management_filter_input");
        let searchInputClear = document.querySelector<HTMLInputElement>("#user_management_filter_clear_button");
        this.table = new TableSortable("#user_management_table", tableColumns, searchInput, searchInputClear, 10, this.registerListItemButtons);

        Stubegru.dom.addEventListener("#user_management_create_user_button", "click", UserManagementModule.controller.showUserModalForCreate);

        Stubegru.dom.addEventListener("#user_management_modal_form_password_change_button", "click", () => this.showPasswordField(true));
    }

    setRolePresets(presets: UserRole[]) {
        //Generate selectable role option for userEditModal's user_management_modal_form_role input
        let html = `<option value="" disabled selected>Bitte wählen</option>`;
        for (const role of presets) {
            html += `<option value="${role.id}" title="${role.description}">${role.name}</option>`;
        }
        document.querySelector("#user_management_modal_form_role").innerHTML = html;
    }



    async renderListView(userList: StubegruUser[]) {
        let tableDataList = [];

        for (let userId in userList) {
            let user = userList[userId] as UserListItem;
            let editBtn = `<button type="button" class="btn btn-default btn-sm user-management-edit-btn" data-user-id="${user.id}">
                                <i class="fas fa-pencil-alt"></i>&nbsp; Bearbeiten
                           </button>`;
            let deleteBtn = `&nbsp;<button class="btn btn-danger btn-sm user-management-delete-btn" type="button" data-user-id="${user.id}">
                                <i class="far fa-trash-alt"></i> Löschen
                             </button>`;
            user.actionButton = editBtn + deleteBtn;
            user.roleText = UserManagementModule.controller.getRoleData(user.role).name;
            tableDataList.push(user);
        }

        this.table.update(tableDataList, "id"); //button events are registered by table's onUpdate function
        document.querySelector<HTMLInputElement>("#user_management_filter_input").value = "";


    }

    registerListItemButtons() {
        document.querySelectorAll<HTMLElement>(".user-management-edit-btn").forEach(elem => {
            const userId = elem.getAttribute("data-user-id");
            Stubegru.dom.addEventListener(elem, "click", () => UserManagementModule.controller.showUserModalForUpdate(userId));
        });

        document.querySelectorAll<HTMLElement>(".user-management-delete-btn").forEach(elem => {
            const userId = elem.getAttribute("data-user-id");
            Stubegru.dom.addEventListener(elem, "click", () => UserManagementModule.controller.handleUserDelete(userId));
        });
    }

    setModalSubmitEvent(callback: Function) {
        Stubegru.dom.removeEventListener(this.modalForm, "submit");
        Stubegru.dom.addEventListener(this.modalForm, "submit", (event) => {
            event.preventDefault();
            callback();
        });
    }


    /**
     * Sets form data AND generates PermissionToggles
     */
    setModalFormData(userData: StubegruUserWithPerm) {
        document.querySelector<HTMLInputElement>("#user_management_modal_form_name").value = userData.name;
        document.querySelector<HTMLInputElement>("#user_management_modal_form_mail").value = userData.mail;
        document.querySelector<HTMLInputElement>("#user_management_modal_form_account").value = userData.account;
        document.querySelector<HTMLInputElement>("#user_management_modal_form_role").value = userData.role;
        document.querySelector<HTMLInputElement>("#user_management_modal_form_password").value = ""; //Password field is set to empty value
        this.showPasswordField(false);
        this.generatePermissionToggles(userData.permissions);
    }

    getModalFormData(): UserManagementDataForUpdate {
        let userData = {} as UserManagementDataForUpdate;
        userData.name = document.querySelector<HTMLInputElement>("#user_management_modal_form_name").value;
        userData.mail = document.querySelector<HTMLInputElement>("#user_management_modal_form_mail").value;
        userData.account = document.querySelector<HTMLInputElement>("#user_management_modal_form_account").value;
        userData.role = document.querySelector<HTMLInputElement>("#user_management_modal_form_role").value;

        //Nur wenn in das Passwort Input etwas eingetragen wurde, wird das Passwort geändert und als Hash in der DB gespeichert
        if (document.querySelector<HTMLInputElement>("#user_management_modal_form_password").value != "") {
            userData.password = document.querySelector<HTMLInputElement>("#user_management_modal_form_password").value;
            userData.pwdChanged = true;
        } else {
            userData.password = "notChanged";
            userData.pwdChanged = false;
        }

        //Permissions
        userData.permissions = [];
        for (const permId in this.permissionToggles) {
            if (this.permissionToggles[permId].getState()) { userData.permissions.push(permId); }
        }

        return userData;
    }

    resetModalForm = () => {
        this.modalForm.reset();
        document.querySelector("#user_management_modal_form_permission_container").innerHTML = "";
        this.showPasswordField(true);
    }


    showPasswordField(isVisible: boolean) {
        Stubegru.dom.setVisibility("#user_management_modal_form_password", isVisible);
        Stubegru.dom.setVisibility("#user_management_modal_form_password_change_button", !isVisible);
    }

    async generatePermissionToggles(userPermissions: Permission[]) {
        const permContainer = document.querySelector("#user_management_modal_form_permission_container");
        permContainer.innerHTML = "";

        this.permissionToggles = {};

        const allPermissions = UserManagementModule.controller.allPermissions;
        for (let perm of allPermissions) {

            permContainer.insertAdjacentHTML('beforeend', `
                <hr style="margin:3px;">
                <div class="row">
                    <div class="col-xs-2">
                        <input type="checkbox" id="user_management_permission_toggle_${perm.id}"
                        data-width="70px" data-on-style="primary" data-off-style="default">
                    </div>
                    <div class="col-xs-3">
                        <b>${perm.id}</b>
                    </div>
                    <div class="col-xs-7">
                        ${perm.description}
                    </div>
                </div>`);

            const toggle = new StubegruToggle(`#user_management_permission_toggle_${perm.id}`);
            const isChecked = userPermissions.some(userPerm => userPerm.id == perm.id);
            toggle.setState(isChecked);
            this.permissionToggles[perm.id] = toggle;
        }
    }





    //Wird aufgerufen, wenn die Rolle im Modal Dropdown geändert wird um default Berechtigungen zu setzen
    onRoleSelect = () => {
        const roleId = document.querySelector<HTMLInputElement>("#user_management_modal_form_role").value;
        const roleProps = UserManagementModule.controller.getRoleData(roleId);

        if (roleProps == undefined) {
            console.error(`Selected role has id ${roleId}. But this role has no presets.`);
            return;
        }

        //First disable all
        for (const permId in this.permissionToggles) {
            const toggle = this.permissionToggles[permId];
            toggle.setState(false);
        }

        //Then enable all toggles where user have permission
        let rolePermissions = roleProps.permission;
        for (const permId of rolePermissions) {
            this.permissionToggles[permId].setState(true);
        }
    }


}