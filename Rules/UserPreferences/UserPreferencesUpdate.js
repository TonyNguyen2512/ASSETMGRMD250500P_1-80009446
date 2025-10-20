import CommonLibrary from '../Common/Library/CommonLibrary';
import Logger from '../Log/Logger';
import LoadPersonaOverview from '../Persona/LoadPersonaOverview';
import PersonaLibrary from '../Persona/PersonaLibrary';
import PersonalizationPreferences from './PersonalizationPreferences';
import isWindows from './../Common/IsWindows';

export default async function UserPreferencesUpdate(context) {
    try {
        let resultPromise = context.executeAction('/SAPAssetManager/Actions/Page/CancelPage.action');  // close the modal with cancel to clear all pending actions
        if (context.getControls() && context.getControls().length > 0) {
            const fcContainer = context.getControls()[0];
            const [layout, reading, checklists, filters, aiSwitch, serviceItems] = ['LayoutSeg', 'ReadingsScreenSeg', 'CheckListScreenSeg', 'FilterSwitch', 'AISwitch', 'ServiceItemsViewSeg'].map(controlName => fcContainer.getControl(controlName));
            if (reading) {
                await PersonalizationPreferences.setMeasuringPointView(context, CommonLibrary.getListPickerValue(reading.getValue()));
            }
            if (checklists) {
                await PersonalizationPreferences.setInspectionCharacteristicsView(context, CommonLibrary.getListPickerValue(checklists.getValue()));
            }
            if (filters) {
                await PersonalizationPreferences.setPersistFilterPreference(context, filters.getValue());
            }
            if (aiSwitch) {
                await PersonalizationPreferences.setAISwitchPreference(context, aiSwitch.getValue());
            }
            if (serviceItems) {
                await PersonalizationPreferences.setServiceItemsView(context, CommonLibrary.getListPickerValue(serviceItems.getValue()));
            }

            if (!isWindows(context)) {
                if (layout) {
                    const oldValue = await PersonalizationPreferences.getLayoutStylePreference(context);
                    const newValue = CommonLibrary.getListPickerValue(layout.getValue());
                    if (oldValue !== newValue) {
                        resultPromise = resultPromise
                            .then(() => PersonalizationPreferences.setLayoutStylePreference(context, newValue))
                            .then(() => context.showActivityIndicator(context.localizeText('switching_home_screen_layout')))
                            .then(activityIndicatorId => LoadPersonaOverview(context)
                                .then(() => context.dismissActivityIndicator(activityIndicatorId)))
                            .then(() => getSectionedTableOnOverviewPage(context))
                            .then(sectionedTable => sectionedTable?.redraw());  // Reload the sectioned table on the persona overview
                    }
                    //return context.evaluateTargetPathForAPI('#Page:-Previous').redraw();  // Refresh the action bar
                    //return LoadPersonaOverview(context);
                }
            }
        }
        return resultPromise;
    } catch (error) {  // in case a sync fails halfway
        Logger.debug('USER PREFERENCES', error);
        return undefined;
    }
}

async function getSectionedTableOnOverviewPage(context) {
    const overviewPageName = PersonaLibrary.getPersonaOverviewStateVariablePage(context);
    const overviewPage = context.evaluateTargetPathForAPI('#Page:' + overviewPageName);
    return overviewPage?.getControls()?.find(c => c.getType() === 'Control.Type.SectionedTable');
}
