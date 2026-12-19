import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
export default class AbsenceService {
    async getAbsence(absenceId) {
        return await Stubegru.fetch.getJson("ts_modules/absence/backend/get_absence.php", { id: absenceId });
    }
    async getAllAbsence() {
        return await Stubegru.fetch.getJson("ts_modules/absence/backend/get_all_absence.php");
    }
    async deleteAbsence(absenceId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/absence/backend/delete_absence.php", { id: absenceId });
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async updateAbsence(data) {
        let resp = await Stubegru.fetch.postJson("ts_modules/absence/backend/update_absence.php", data);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async createAbsence(data) {
        let resp = await Stubegru.fetch.postJson("ts_modules/absence/backend/create_absence.php", data);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
}
