import Alert from "../../../components/alert/alert.js";
import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { Permission } from "../../../components/user_utils/permission_request.js";
import UserManagementModule, { UserRole } from "./user_management_module.js";

export default class UserManagementController {

    rolePresets: UserRole[];
    allPermissions: Permission[];


    async init() {
        this.rolePresets = await UserManagementModule.service.getRolePresets();
        this.allPermissions = await UserManagementModule.service.getAllPermissions();
        UserManagementModule.view.setRolePresets(this.rolePresets);
        await this.refreshUserList();
    }

    getRoleData(roleId: string): UserRole {
        return this.rolePresets.find(role => role.id == roleId);
    }

    async refreshUserList() {
        try {
            let userList = await UserManagementModule.service.getAllUser();
            UserManagementModule.view.renderListView(userList);
        } catch (error) {
            Alert.alertError(error);
        }
    }

    handleModalSubmitButton = async (event: SubmitEvent) => {
        try {
            event.preventDefault();
            Stubegru.utils.showButtonSpinner("#user_management_modal_form_submit_button");
            let resp;
            const modal = UserManagementModule.view.modal;
            let userData = UserManagementModule.view.getModalFormData();

            if (modal.mode == "create") {
                resp = await UserManagementModule.service.createUser(userData);
            }
            if (modal.mode == "update") {
                userData.id = modal.recordId;
                resp = await UserManagementModule.service.updateUser(userData);
            }

            Alert.alertResp(resp, "Nutzerdaten speichern");
            await this.refreshUserList();
            UserManagementModule.view.modal.hide();
        } catch (error) {
            Alert.alertError(error);
        } finally {
            Stubegru.utils.removeButtonSpinner("#user_management_modal_form_submit_button");
        }
    }


    async handleUserDelete(userId: string) {
        try {
            let confirmResp = await Alert.confirmDelete("Nutzeraccount löschen", "Soll der Nutzeraccount wirklich gelöscht werden?");
            if (confirmResp != true) { return; }
            let resp = await UserManagementModule.service.deleteUser(userId);
            Alert.alertResp(resp, "Nutzeraccount Löschen");
            await this.refreshUserList();
        } catch (error) {
            Alert.alertError(error);
        }
    }

    async showUserModalForUpdate(userId: string) {
        try {
            const userData = await UserManagementModule.service.getUser(userId);
            UserManagementModule.view.setModalFormData(userData);
            UserManagementModule.view.modal.showWithState("update", userId);
        } catch (error) {
            Alert.alertError(error);
        }
    }

    async showUserModalForCreate() {
        try {
            UserManagementModule.view.generatePermissionToggles([]);
            UserManagementModule.view.modal.showWithState("create");
        } catch (error) {
            Alert.alertError(error);
        }
    }


}




