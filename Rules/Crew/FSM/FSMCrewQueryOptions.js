import FilterLibrary from '../../Filter/FilterLibrary';
import FSMCrewLibrary from '../FSMCrewLibrary';
import FSMCrewCaption from './FSMCrewCaption';

export default async function FSMCrewQueryOptions(context) {
    const caption = await FSMCrewCaption(context);
    context.getPageProxy().setCaption(caption);
    FilterLibrary.setFilterActionItemText(context, context.evaluateTargetPath('#Page:FSMS4CrewPage'), context);
    
    const fsmCrewQueryOptions = await FSMCrewLibrary.getFSMCrewQuery(context);
    return `$expand=CrewListItems&$filter=${fsmCrewQueryOptions}`;
}
