import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import { Permission } from "../../../components/user_utils/permission_request.js";
import UserUtils from "../../../components/user_utils/user_utils.js";
import { UserManagementDataForCreate, UserManagementDataForUpdate, UserRole } from "./user_management_module.js";

export default class UserManagementService {

    async getRolePresets() {
        return await Stubegru.fetch.getJson(`ts_modules/user_management/backend/get_role_preset.php`) as UserRole[];
    }

    async getAllPermissions() {
        return await Stubegru.fetch.getJson("ts_modules/user_management/backend/get_all_permission.php") as Permission[];
    }

    async getAllUser() {
        return await UserUtils.getAllUsers(true);
    }

    async getUser(userId: string) {
        return await UserUtils.getUserInfo(userId);
    }

    async updateUser(userData: UserManagementDataForUpdate) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/update_user.php", userData) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async createUser(userData: UserManagementDataForCreate) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/create_user.php", userData) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async deleteUser(userId: string) {
        let resp = await Stubegru.fetch.postJson("ts_modules/user_management/backend/delete_user.php", { id: userId }) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }
}
