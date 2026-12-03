import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import UserUtils from "../../../../../components/user_utils/user_utils.js";
import CalendarModule from "../calendar_module.js";
export default class RoomView {
    init() {
        document.querySelectorAll(".meeting-room-input").forEach(elem => Stubegru.dom.addEventListener(elem, "change", () => CalendarModule.meetingView.setUnsavedChanges(true)));
        this.initRoomEditButtons();
    }
    initRoomEditButtons() {
        Stubegru.dom.addEventListener("#meeting_detail_edit_room_button", "click", CalendarModule.roomController.showRoomFormForUpdate);
        Stubegru.dom.addEventListener("#meeting_detail_new_room_button", "click", CalendarModule.roomController.showRoomFormForCreate);
        Stubegru.dom.addEventListener("#calendar_cancel_room_button", "click", CalendarModule.roomController.cancelRoomEdit);
        Stubegru.dom.addEventListener("#calendar_delete_room_button", "click", CalendarModule.roomController.deleteRoom);
        Stubegru.dom.addEventListener("#meeting_detail_room_form", "submit", CalendarModule.roomController.saveRoom);
    }
    resetRoomForm() {
        let form = document.querySelector("#meeting_detail_room_form");
        form.reset();
    }
    setRoomDropdown(roomList) {
        let ownId = UserUtils.currentUser.id;
        let selectHtml = "<option value=''>Bitte wählen...</option>";
        let postHtml = "";
        for (const room of roomList) {
            const optionString = `<option value='${room.id}'>${room.titel}</option>`;
            ownId == room.besitzer ? selectHtml += optionString : postHtml += optionString; //Add own entries at top
        }
        document.querySelector("#meeting_detail_room").innerHTML = selectHtml + postHtml;
    }
    setRoomFormVisible(isVisible) {
        Stubegru.dom.slideToState("#meeting_room_form_container", isVisible);
    }
    setRoomData(roomData) {
        document.querySelector("#raum_id").value = roomData.id;
        document.querySelector("#raum_kanal").value = roomData.kanal;
        document.querySelector("#raum_titel").value = roomData.titel;
        document.querySelector("#raum_nr").value = roomData.raumnummer;
        document.querySelector("#raum_etage").value = roomData.etage;
        document.querySelector("#raum_strasse").value = roomData.strasse;
        document.querySelector("#raum_hausnr").value = roomData.hausnummer;
        document.querySelector("#raum_plz").value = roomData.plz;
        document.querySelector("#raum_ort").value = roomData.ort;
        document.querySelector("#raum_link").value = roomData.link;
        document.querySelector("#raum_passwort").value = roomData.passwort;
        document.querySelector("#raum_telefon").value = roomData.telefon;
    }
    getRoomData() {
        let roomData = {};
        roomData.id = document.querySelector("#raum_id").value;
        roomData.kanal = document.querySelector("#raum_kanal").value;
        roomData.titel = document.querySelector("#raum_titel").value;
        roomData.raumnummer = document.querySelector("#raum_nr").value;
        roomData.etage = document.querySelector("#raum_etage").value;
        roomData.strasse = document.querySelector("#raum_strasse").value;
        roomData.hausnummer = document.querySelector("#raum_hausnr").value;
        roomData.plz = document.querySelector("#raum_plz").value;
        roomData.ort = document.querySelector("#raum_ort").value;
        roomData.link = document.querySelector("#raum_link").value;
        roomData.passwort = document.querySelector("#raum_passwort").value;
        roomData.telefon = document.querySelector("#raum_telefon").value;
        return roomData;
    }
}
