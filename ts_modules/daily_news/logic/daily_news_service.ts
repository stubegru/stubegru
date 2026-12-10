import Stubegru from "../../../components/stubegru_core/logic/stubegru.js";
import { StubegruHttpResponse } from "../../../components/stubegru_core/logic/stubegru_fetch.js";
import { DailyNewsObject } from "./daily_news_module.js";

export default class DailyNewsService {

    async getDailyNews(dailyNewsId: string) {
        return await Stubegru.fetch.getJson("ts_modules/daily_news/backend/get_daily_news.php", { id: dailyNewsId }) as DailyNewsObject;
    }

    async getAllDailyNews() {
        return await Stubegru.fetch.getJson("ts_modules/daily_news/backend/get_all_daily_news.php") as DailyNewsObject[];
    }

    async updateDailyNews(data: DailyNewsObject) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/update_daily_news.php", data) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async createDailyNews(data: Omit<DailyNewsObject, "id">) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/create_daily_news.php", data) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async deleteDailyNews(dailyNewsId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/delete_daily_news.php", { id: dailyNewsId }) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

    async moveDailyNewsToWiki(dailyNewsId) {
        let resp = await Stubegru.fetch.postJson("ts_modules/daily_news/backend/move_to_wiki.php", { id: dailyNewsId }) as StubegruHttpResponse;
        if (resp.status == "error") { throw new Error(resp.message) };
        return resp;
    }

}
