import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
export default class DailyNewsService {
    async getDailyNews(dailyNewsId) {
        return await Stubegru.fetch.getJson("ts_modules/daily_news/backend/get_daily_news.php", { id: dailyNewsId });
    }
    async getAllDailyNews() {
        return await Stubegru.fetch.getJson("ts_modules/daily_news/backend/get_all_daily_news.php");
    }
    async updateDailyNews(data) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/update_daily_news.php", data);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async createDailyNews(data) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/create_daily_news.php", data);
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async deleteDailyNews(dailyNewsId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/delete_daily_news.php", { id: dailyNewsId });
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
    async moveDailyNewsToWiki(dailyNewsId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/move_to_wiki.php", { id: dailyNewsId });
        if (resp.status == "error") {
            throw new Error(resp.message);
        }
        ;
        return resp;
    }
}
