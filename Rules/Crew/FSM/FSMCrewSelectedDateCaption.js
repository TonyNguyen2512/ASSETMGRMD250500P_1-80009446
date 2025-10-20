import CommonLibrary from '../../Common/Library/CommonLibrary';

export default function FSMCrewSelectedDateCaption(context) {
    let selectedDate = new Date();
    let todayText = '';

    const sectionedTableControl = context.getPageProxy().getControl('SectionedTable');
    if (sectionedTableControl) {
        const calendarSection = sectionedTableControl.getSection('CalendarSection');
        selectedDate = calendarSection.getSelectedDate();
    }

    if (selectedDate.toDateString() === (new Date()).toDateString()) {
        todayText = `(${context.localizeText('today')})`;
    }

    return `${CommonLibrary.dateToDayOfWeek(selectedDate, context)} ${selectedDate.getDate()} ${todayText || ''}`;
}
