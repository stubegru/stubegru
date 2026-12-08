import { Modal } from "../../bootstrap/v3/ts_wrapper";
export default class StubegruModal extends Modal {
    mode;
    recordId;
    show(mode, recordId) {
        if (mode) {
            this.mode = mode;
            this.recordId = recordId;
        }
        super.show();
    }
}
