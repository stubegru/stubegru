import { Modal } from "../../bootstrap/v3/ts_wrapper";

export default class StubegruModal extends Modal {

    mode: ModalMode;
    recordId: string;

    show(): void;
    show(mode: ModalMode, recordId?: string): void;
    show(mode?: ModalMode, recordId?: string): void {
        if (mode) {
            this.mode = mode;
            this.recordId = recordId;
        }
        super.show();
    }


}

export type ModalMode = "create" | "update" | "delete";