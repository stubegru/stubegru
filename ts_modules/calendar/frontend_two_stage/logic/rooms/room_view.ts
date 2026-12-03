import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import UserUtils from "../../../../../components/user_utils/user_utils.js";
import CalendarModule from "../calendar_module.js";
import { Room } from "./room_service.js";

export default class RoomView {

    init() {
        document.querySelectorAll<HTMLElement>(".meeting-room-input").forEach(elem => Stubegru.dom.addEventListener(elem, "change", () => CalendarModule.meetingView.setUnsavedChanges(true)));
        this.initRoomEditButtons();
    }

    private initRoomEditButtons() {
        Stubegru.dom.addEventListener("#meeting_detail_edit_room_button", "click", CalendarModule.roomController.showRoomFormForUpdate);
        Stubegru.dom.addEventListener("#meeting_detail_new_room_button", "click", CalendarModule.roomController.showRoomFormForCreate);
        Stubegru.dom.addEventListener("#calendar_cancel_room_button", "click", CalendarModule.roomController.cancelRoomEdit);
        Stubegru.dom.addEventListener("#calendar_delete_room_button", "click", CalendarModule.roomController.deleteRoom);
        Stubegru.dom.addEventListener("#meeting_detail_room_form", "submit", CalendarModule.roomController.saveRoom);
    }

    resetRoomForm() {
        let form = document.querySelector("#meeting_detail_room_form") as HTMLFormElement;
        form.reset();
    }

    setRoomDropdown(roomList: Room[]) {
        let ownId = UserUtils.currentUser.id;

        let selectHtml = "<option value=''>Bitte wählen...</option>";
        let postHtml = "";
        for (const room of roomList) {
            const optionString = `<option value='${room.id}'>${room.titel}</option>`
            ownId == room.besitzer ? selectHtml += optionString : postHtml += optionString; //Add own entries at top
        }
        document.querySelector("#meeting_detail_room").innerHTML = selectHtml + postHtml;
    }

    setRoomFormVisible(isVisible: boolean) {
        Stubegru.dom.slideToState("#meeting_room_form_container", isVisible);
    }

    setRoomData(roomData: Room) {
        document.querySelector<HTMLInputElement>("#raum_id").value = roomData.id;
        document.querySelector<HTMLInputElement>("#raum_kanal").value = roomData.kanal;
        document.querySelector<HTMLInputElement>("#raum_titel").value = roomData.titel;
        document.querySelector<HTMLInputElement>("#raum_nr").value = roomData.raumnummer;
        document.querySelector<HTMLInputElement>("#raum_etage").value = roomData.etage;
        document.querySelector<HTMLInputElement>("#raum_strasse").value = roomData.strasse;
        document.querySelector<HTMLInputElement>("#raum_hausnr").value = roomData.hausnummer;
        document.querySelector<HTMLInputElement>("#raum_plz").value = roomData.plz;
        document.querySelector<HTMLInputElement>("#raum_ort").value = roomData.ort;
        document.querySelector<HTMLInputElement>("#raum_link").value = roomData.link;
        document.querySelector<HTMLInputElement>("#raum_passwort").value = roomData.passwort;
        document.querySelector<HTMLInputElement>("#raum_telefon").value = roomData.telefon;
    }

    getRoomData() {
        let roomData = {} as Room;
        roomData.id = document.querySelector<HTMLInputElement>("#raum_id").value;
        roomData.kanal = document.querySelector<HTMLInputElement>("#raum_kanal").value;
        roomData.titel = document.querySelector<HTMLInputElement>("#raum_titel").value;
        roomData.raumnummer = document.querySelector<HTMLInputElement>("#raum_nr").value;
        roomData.etage = document.querySelector<HTMLInputElement>("#raum_etage").value;
        roomData.strasse = document.querySelector<HTMLInputElement>("#raum_strasse").value;
        roomData.hausnummer = document.querySelector<HTMLInputElement>("#raum_hausnr").value;
        roomData.plz = document.querySelector<HTMLInputElement>("#raum_plz").value;
        roomData.ort = document.querySelector<HTMLInputElement>("#raum_ort").value;
        roomData.link = document.querySelector<HTMLInputElement>("#raum_link").value;
        roomData.passwort = document.querySelector<HTMLInputElement>("#raum_passwort").value;
        roomData.telefon = document.querySelector<HTMLInputElement>("#raum_telefon").value;
        return roomData;
    }


}