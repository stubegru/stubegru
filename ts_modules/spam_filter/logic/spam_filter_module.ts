import SpamFilterController from "./spam_filter_controller.js";
import SpamFilterService from "./spam_filter_service.js";
import SpamFilterView from "./spam_filter_view.js";

export default class SpamFilterModule {

    static state = {};

    static service: SpamFilterService;
    static controller: SpamFilterController;
    static view: SpamFilterView;

    static async init() {
        SpamFilterModule.service = new SpamFilterService();
        SpamFilterModule.controller = new SpamFilterController();
        SpamFilterModule.view = new SpamFilterView();

        await SpamFilterModule.controller.init();
    }
}

SpamFilterModule.init();


export interface SpamFilter {
    id: string;
    name: string;
    mail: string;
    reason: string;
    type: string;
    ip: string;
    expires: string;
    created?: string;
    initiator?: string;
}

export interface SpamFilterListItem extends SpamFilter {
    actionButton: string;
}










