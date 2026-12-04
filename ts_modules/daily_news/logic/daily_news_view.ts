///@VSCode:tuwrraphael.queryselector-completion: import html from "../module.html";
import CKEditor from '../../../components/ckeditor/v4/ts_wrapper.js';
import DailyNewsModule, { DailyNewsObject } from "./daily_news_module.js";
import Stubegru from '../../../components/stubegru_core/logic/stubegru.js';
import { Modal } from '../../../components/bootstrap/v3/ts_wrapper.js';
import UserUtils from '../../../components/user_utils/user_utils.js';
import StubegruToggle from '../../../components/stubegru_toggle/stubegru_toggle.js';



export default class DailyNewsView {


    richTextEditor: CKEditor;
    modal: Modal;
    onlyCurrentToggle: StubegruToggle;
    priorityToggle: StubegruToggle;

    async init() {
        this.richTextEditor = new CKEditor('daily_news_text', { height: "200px", extraPlugins: "wikiword" });

        this.modal = new Modal('#daily_news_modal');
        this.modal.addEventListener("hide.bs.modal", this.resetModalForm);

        this.priorityToggle = new StubegruToggle("#daily_news_priority");
        this.onlyCurrentToggle = new StubegruToggle("#daily_news_only_current_toggle");
        this.onlyCurrentToggle.onChange(this.updateShowCurrentState);

        document.querySelector("#daily_news_create_button").addEventListener("click", DailyNewsModule.controller.showDailyNewsModalForCreate);
        document.querySelector("#daily_news_modal_form").addEventListener("submit", (event) => {
            event.preventDefault();
            DailyNewsModule.controller.saveDailyNews();
        });

        this.resetModalForm(false);
    }

    updateShowCurrentState(state) {
        Stubegru.dom.slideToState("#daily_news_item_container_future", state);
    }

    resetModalForm = (setToggle = true) => {
        document.querySelector<HTMLInputElement>('#daily_news_title').value = "";
        this.richTextEditor.setData("");
        var d = new Date();
        document.querySelector<HTMLInputElement>('#daily_news_start').value = Stubegru.utils.formatDate(d, "YYYY-MM-DD");
        d = new Date(d.getTime() + 1000 * 60 * 60 * 24 * 7); //Add 7 days
        document.querySelector<HTMLInputElement>('#daily_news_end').value = Stubegru.utils.formatDate(d, "YYYY-MM-DD");
        if (setToggle) { //Toggle must not be set on initial form reset (toggle lib is buggy...)
            this.priorityToggle.setState(false);
        }
    }

    toggleMessageView() {
        let showOnlyCurrent = DailyNewsModule.state.showOnlyCurrentMessages;
        if (showOnlyCurrent) {
            document.querySelector("#toggleMessageButton").innerHTML = `<i class="fas fa-eye"></i>&nbsp; Alle anzeigen`;
            Stubegru.dom.slideDown("#future_message_container");
            showOnlyCurrent = false;
        } else {
            document.querySelector("#toggleMessageButton").innerHTML = `<i class="fas fa-eye-slash"></i>&nbsp; Nur aktuelle anzeigen`;
            Stubegru.dom.slideUp("#future_message_container");
            showOnlyCurrent = true;
        }
    }

    setFormData = (dailyNews: DailyNewsObject) => {
        document.querySelector<HTMLInputElement>("#daily_news_id").value = dailyNews.id;
        document.querySelector<HTMLInputElement>("#daily_news_title").value = dailyNews.titel;
        document.querySelector<HTMLInputElement>("#daily_news_start").value = dailyNews.beginn;
        document.querySelector<HTMLInputElement>("#daily_news_end").value = dailyNews.ende;
        this.priorityToggle.setState(dailyNews.prioritaet == 1);
        this.richTextEditor.setData(dailyNews.inhalt);
    }

    async renderListView(dailyNewsList: DailyNewsObject[]) {
        let html = { present: "", future: "" };

        for (let currentNews of dailyNewsList) {
            let priorityClass = currentNews.prioritaet == 1 ? "daily-news-important" : "";
            let container = new Date(currentNews.beginn).getTime() > new Date().getTime() ? "future" : "present"
            let currentEnd = Stubegru.utils.formatDate(currentNews.ende, "DD.MM.YYYY");
            //@ts-expect-error
            const textWithRenderedWikiwords = await stubegru.modules.wiki.wikiUtils.handleWikiWords(currentNews.inhalt); //TODO: refactor handle WIKIWORDS!!!

            html[container] += `
            <div class="panel panel-default my-2">
                <div class="panel-heading ${priorityClass}">
                    <a href="#daily_news_collapse_${currentNews.id}" data-toggle="collapse" class="stubegru-module-title">
                        <div class="row m-0">
                            <div class="col-sm-10 ${priorityClass}">
                                <b>${currentNews.titel}</b>
                            </div>
                            <div class="col-sm-2 d-flex justify-content-end">
                                <i class="fas fa-caret-down"></i>
                            </div>
                        </div>
                    </a>
                </div>
                <div id="daily_news_collapse_${currentNews.id}" class="collapse">
                    <div class="panel-body">
                        <p>${textWithRenderedWikiwords}</p>
                        <hr>
                        <div class="row">
                            <div class="col-12 d-flex justify-content-end pe-2">
                                <button class="btn btn-secondary daily-news-to-wiki-button mx-2 permission-MOVE_TO_WIKI permission-required" data-daily-news-id="${currentNews.id}">
                                    <i class="fas fa-share-square"></i>&nbsp; Ins Wiki schieben
                                </button>
                                <button class="btn btn-default daily-news-edit-button mx-2 permission-DAILY_NEWS_WRITE permission-required" data-daily-news-id="${currentNews.id}">
                                    <i class="fas fa-pencil-alt"></i>&nbsp; Bearbeiten
                                </button>
                                <button class="btn btn-danger daily-news-delete-button mx-2 permission-DAILY_NEWS_WRITE permission-required" data-daily-news-id="${currentNews.id}">
                                    <i class="far fa-trash-alt"></i>&nbsp; Löschen
                                </button>
                            </div>
                        </div>

                    </div>
                    <div class="panel-footer">
                        <div class="row m-0">
                            <div class="col-12 d-flex justify-content-between">
                                <small>Wird angezeigt bis: <b>${currentEnd}</b></small>
                                <small> Zuletzt geändert: <b>${currentNews.erfassungsdatum}</b></small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        document.querySelector("#daily_news_item_container_present").innerHTML = html.present;
        document.querySelector("#daily_news_item_container_future").innerHTML = html.future;
        UserUtils.updateAdminElements();
        this.registerButtonEvents();
    }

    registerButtonEvents() {
        document.querySelectorAll<HTMLElement>(".daily-news-delete-button").forEach(elem => {
            const dailyNewsId = elem.getAttribute("data-daily-news-id");
            elem.addEventListener("click", () => DailyNewsModule.controller.deleteDailyNews(dailyNewsId));
        });
        document.querySelectorAll<HTMLElement>(".daily-news-edit-button").forEach(elem => {
            const dailyNewsId = elem.getAttribute("data-daily-news-id");
            elem.addEventListener("click", () => DailyNewsModule.controller.showDailyNewsModalForUpdate(dailyNewsId));
        });
        document.querySelectorAll<HTMLElement>(".daily-news-to-wiki-button").forEach(elem => {
            const dailyNewsId = elem.getAttribute("data-daily-news-id");
            elem.addEventListener("click", () => DailyNewsModule.controller.moveDailyNewsToWiki(dailyNewsId));
        });
    }

    getFormData = (): DailyNewsObject => {
        return {
            id: document.querySelector<HTMLInputElement>('#daily_news_id').value,
            titel: document.querySelector<HTMLInputElement>('#daily_news_title').value,
            inhalt: DailyNewsModule.view.richTextEditor.getData(),
            beginn: document.querySelector<HTMLInputElement>('#daily_news_start').value,
            ende: document.querySelector<HTMLInputElement>('#daily_news_end').value,
            prioritaet: this.priorityToggle.getState() ? 1 : 0,
        }
    }
}