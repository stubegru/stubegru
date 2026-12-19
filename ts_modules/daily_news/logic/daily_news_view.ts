import CKEditor from '../../../components/ckeditor/v4/ts_wrapper.js';
import Stubegru from '../../../components/stubegru_core/logic/stubegru.js';
import StubegruModal from '../../../components/stubegru_core/logic/stubegru_modal.js';
import StubegruToggle from '../../../components/stubegru_toggle/stubegru_toggle.js';
import UserUtils from '../../../components/user_utils/user_utils.js';
import DailyNewsModule, { DailyNewsObject } from "./daily_news_module.js";

export default class DailyNewsView {

    richTextEditor: CKEditor;
    modal: StubegruModal;
    modalForm: HTMLFormElement;
    onlyCurrentToggle: StubegruToggle;
    priorityToggle: StubegruToggle;

    async init() {
        this.richTextEditor = new CKEditor('daily_news_modal_form_ck_editor', { height: "200px", extraPlugins: "wikiword" });

        this.modal = new StubegruModal('#daily_news_modal');
        this.modal.addEventListener("hide.bs.modal", this.resetModalForm);

        this.modalForm = document.querySelector<HTMLFormElement>("#daily_news_modal_form");
        this.modalForm.addEventListener("submit", DailyNewsModule.controller.handleDailyNewsModalSubmit);

        this.priorityToggle = new StubegruToggle("#daily_news_priority");

        this.onlyCurrentToggle = new StubegruToggle("#daily_news_only_current_toggle");
        this.onlyCurrentToggle.onChange(this.onOnlyCurrentToggleChange);

        document.querySelector("#daily_news_create_button").addEventListener("click", DailyNewsModule.controller.showDailyNewsModalForCreate);

        this.resetModalForm();
    }

    onOnlyCurrentToggleChange(state) {
        Stubegru.dom.slideToState("#daily_news_item_container_future", state);
    }

    resetModalForm = () => {
        this.modalForm.reset();

        this.richTextEditor.setData("");
        this.priorityToggle.setState(false);

        var d = new Date();
        document.querySelector<HTMLInputElement>('#daily_news_modal_form_start').value = Stubegru.utils.formatDate(d, "YYYY-MM-DD");
        d = new Date(d.getTime() + 1000 * 60 * 60 * 24 * 7); //Add 7 days
        document.querySelector<HTMLInputElement>('#daily_news_modal_form_end').value = Stubegru.utils.formatDate(d, "YYYY-MM-DD");
    }

    setModalFormData = (dailyNews: DailyNewsObject) => {
        document.querySelector<HTMLInputElement>("#daily_news_modal_form_title").value = dailyNews.title;
        document.querySelector<HTMLInputElement>("#daily_news_modal_form_start").value = dailyNews.start;
        document.querySelector<HTMLInputElement>("#daily_news_modal_form_end").value = dailyNews.end;
        this.priorityToggle.setState(dailyNews.priority);
        this.richTextEditor.setData(dailyNews.message);
    }

    getModalFormData = (): Omit<DailyNewsObject, "id"> => {
        return {
            title: document.querySelector<HTMLInputElement>('#daily_news_modal_form_title').value,
            message: DailyNewsModule.view.richTextEditor.getData(),
            start: document.querySelector<HTMLInputElement>('#daily_news_modal_form_start').value,
            end: document.querySelector<HTMLInputElement>('#daily_news_modal_form_end').value,
            priority: this.priorityToggle.getState() 
        }
    }

    async renderListView(dailyNewsList: DailyNewsObject[]) {
        let html = { present: "", future: "" };

        for (let currentNews of dailyNewsList) {

            let priorityClass = currentNews.priority ? "daily-news-important" : "";
            let currentEnd = Stubegru.utils.formatDate(currentNews.end, "DD.MM.YYYY");

            const isStartInFuture = new Date(currentNews.start).getTime() > new Date().getTime();
            const isEndInPast = new Date(currentNews.end).getTime() < new Date().getTime();
            let container = (isStartInFuture || isEndInPast) ? "future" : "present";
            const badgeText = isStartInFuture ? "Zukünftig" : "Abgelaufen";
            const badge = `<span class="badge"><i class="fas fa-clock"></i> ${badgeText}</span>`;

            //@ts-expect-error
            const textWithRenderedWikiwords = await stubegru.modules.wiki.wikiUtils.handleWikiWords(currentNews.message); //TODO: refactor handle WIKIWORDS!!!

            html[container] += `
            <div class="panel panel-default my-2">
                <div class="panel-heading ${priorityClass}">
                    <a href="#daily_news_collapse_${currentNews.id}" data-toggle="collapse" class="stubegru-module-title">
                        <div class="row m-0">
                            <div class="col-sm-10 ${priorityClass}">
                                ${container == "future" ? badge : ""}
                                <b>${currentNews.title}</b>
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
                                <small> Zuletzt geändert: <b>${currentNews.lastEdit}</b></small>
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
            elem.addEventListener("click", () => DailyNewsModule.controller.handleDailyNewsDelete(dailyNewsId));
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


}