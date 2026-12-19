import { Modal } from "../../bootstrap/v3/ts_wrapper.js";

export default class StubegruModal extends Modal {

    mode: ModalMode;
    recordId: string;

    constructor(selector: string) {
        super(selector);
        this.addEventListener("hidden.bs.modal", this.resetState);
    }

    showForUpdate(recordId: string) {
        this.showWithState("update", recordId);
    }

    showForCreate() {
        this.showWithState("create");
    }

    showWithState(mode: ModalMode, recordId?: string) {
        this.setState(mode, recordId);
        this.show();
    }

    setState(mode: ModalMode, recordId?: string) {
        this.mode = mode;
        this.recordId = recordId;
    }

    resetState = () => {
        this.mode = undefined;
        this.recordId = undefined;
    }


}

export type ModalMode = "create" | "update";