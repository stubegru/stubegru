import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import UserUtils from "../../../components/user_utils/user_utils.js";
export default class UserManagementService {
    async getRolePresets() {
        return await Stubegru.fetch.getJson(`ts_modules/user_management/backend/get_role_preset.php`);
    }
    async getAllPermissions() {
        return await Stubegru.fetch.getJson("ts_modules/user_management/backend/get_all_permission.php");
    }
    async getAllUser() {
        return await UserUtils.getAllUsers(true);
    }
    async getUser(userId) {
        return await UserUtils.getUserInfo(userId);
    }
    async updateUser(userData) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/update_user.php", userData);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async createUser(userData) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/create_user.php", userData);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async deleteUser(userId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/delete_user.php", { id: userId });
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
}
