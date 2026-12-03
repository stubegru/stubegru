import Stubegru from "../../../../../components/stubegru_core/logic/stubegru.js";
import CalendarModule from "../calendar_module.js";
import { SelfServiceMeeting } from "../meetings/meeting_service.js";
import MeetingView from "../meetings/meeting_view.js";
import CalendarView from "./calendar_view.js";
import MultiselectDropdown from "../../../../../components/multi_select_dropdown/multiselect-dropdown.js";

export default class CalendarFilterView {
    calendarView: CalendarView;

    static channelDescriptions = {
        "personally": "Persönlich vor Ort",
        "phone": "Telefon",
        "webmeeting": "Webmeeting",
    };

    async init(parent: CalendarView, meetingList: SelfServiceMeeting[]) {
        this.calendarView = parent;
        //Add EventListener for Title-Properties select
        Stubegru.dom.addEventListener("#calendar_view_title_properties", "change", this.calendarView.renderMeetings);

        await this.initFilterDropdowns(meetingList);

        //Add eventListener for filter inputs
        document.querySelectorAll<HTMLElement>(".calendar-filter-input").forEach((elem: HTMLSelectElement) => {
            Stubegru.dom.addEventListener(elem, "change", this.calendarView.renderMeetings);
        })

        //Init multiple selects
        MultiselectDropdown({ style: { width: "100%", padding: "5px" }, placeholder: "Alle anzeigen", selector: ".calendar-multiple-select" });
    }

    private async initFilterDropdowns(meetingList: SelfServiceMeeting[]) {
        //Channel filter
        const channelFilterElem = document.querySelector(`.calendar-filter-input[name='channel']`) as HTMLSelectElement;
        for (let propName in CalendarFilterView.channelDescriptions) {
            channelFilterElem.add(new Option(MeetingView.channelDescriptions[propName], propName));
        };

        //Free/Assigned Filter
        const freeFilterElem = document.querySelector(`.calendar-filter-input[name='filterAssignState']`) as HTMLSelectElement;
        freeFilterElem.add(new Option("Freie Termine", "free"));
        freeFilterElem.add(new Option("Vergebene Termine", "assigned"));

        //Owner filter
        const ownerFilterElem = document.querySelector(`.calendar-filter-input[name='ownerId']`) as HTMLSelectElement;

        //Add all meeting-owner to the filter list once
        let knownAdvisors: string[] = [] //list of user ids
        for (let meeting of meetingList) {
            if (knownAdvisors.includes(meeting.ownerId)) continue;
            knownAdvisors.push(meeting.ownerId);
            ownerFilterElem.add(new Option(meeting.owner, meeting.ownerId));
        };
    }

    passedFilter(meeting: SelfServiceMeeting, filter: CalendarFilter): boolean {
        //Rules are interpreted as conjunction (ALL rules must be fulfilled to pass the filter)
        for (const rule of filter.rules) {
            const filterKey = rule.key;
            const meetingValue: string = String(meeting[filterKey]);

            //If this property is not set for this eventType -> rule not fulfilled -> filter not passed -> return false
            if (!meetingValue) { return false; }

            //Check if there's at least one element that is contained in rule's and in eventType's array
            if (!rule.allowedValues.includes(meetingValue)) {
                return false;
            }
        }

        //If this statement is reached -> all rules were fulfilled -> filter is passed -> return true
        return true;
    }

    generateFilterRules() {
        let filter: CalendarFilter = { rules: [] };
        //Select all inputs with filter values
        document.querySelectorAll<HTMLElement>(".calendar-filter-input").forEach((elem: HTMLSelectElement) => {
            //read multi-select values
            const inputName = elem.name;
            const selectedOptions = elem.querySelectorAll('option:checked');
            //Creates an array with all SELECTED values as items. If nothing is selected (no filter set) it creates an empty array
            const selectedValues = Array.from(selectedOptions).map((el: HTMLOptionElement) => el.value);

            //Special case: Special meeting channel attributes ("all","digital")
            if (inputName == "channel") {
                if (selectedValues.length > 0) { selectedValues.push("all"); }
                if (selectedValues.includes("phone") || selectedValues.includes("webmeeting")) {
                    selectedValues.push("digital");
                }
            }

            if (selectedValues.length > 0) { //only add rule, if there's any value selected
                //add it's values to filter rule
                const rule: CalendarFilterRule = { key: inputName, allowedValues: selectedValues };
                filter.rules.push(rule);
            }
        })
        return filter;
    }
}

export interface TitleProperties {
    title: boolean;
    channel: boolean;
    owner: boolean;
}

export interface CalendarFilter {
    rules: CalendarFilterRule[];
}

export interface CalendarFilterRule {
    key: string;
    allowedValues: string[];
}