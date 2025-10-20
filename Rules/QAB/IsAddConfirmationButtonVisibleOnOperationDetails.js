import ConfirmationEntryCreateVisible from '../Confirmations/CreateUpdate/ConfirmationEntryCreateVisible';
import PersonaLibrary from '../Persona/PersonaLibrary';
import EnableWorkOrderEdit from '../UserAuthorizations/WorkOrders/EnableWorkOrderEdit';
import IsAddConfirmationButtonVisible from './IsAddConfirmationButtonVisible';
import { GlobalVar as globals } from '../Common/Library/GlobalCommon';

export default function IsAddConfirmationButtonVisibleOnOperationDetails(context) {
    const isAutoReleaseOn = globals.getAppParam().WORKORDER.AutoRelease === 'Y';
    const isEnabledOnLocal = globals.getAppParam().MOBILESTATUS.EnableOnLocalBusinessObjects === 'Y';

    if (PersonaLibrary.isMaintenanceTechnician(context) && isAutoReleaseOn && isEnabledOnLocal) {
        return EnableWorkOrderEdit(context).then(isEditEnabled => {
            if (!isEditEnabled) return false;
            if (!IsAddConfirmationButtonVisible(context)) return false;

            return ConfirmationEntryCreateVisible(context);
        });
    } 

    return false;
}
