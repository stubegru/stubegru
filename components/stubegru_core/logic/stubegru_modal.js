import { Modal } from "../../bootstrap/v3/ts_wrapper.js";
export default class StubegruModal extends Modal {
    mode;
    recordId;
    constructor(selector) {
        super(selector);
        this.addEventListener("hidden.bs.modal", this.resetState);
    }
    showWithState(mode, recordId) {
        this.setState(mode, recordId);
        this.show();
    }
    setState(mode, recordId) {
        this.mode = mode;
        this.recordId = recordId;
    }
    resetState = () => {
        this.mode = undefined;
        this.recordId = undefined;
    };
}
