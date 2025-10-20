import CommonLibrary from '../../../Common/Library/CommonLibrary';
import ValidationLibrary from '../../../Common/Library/ValidationLibrary';
import MobileStatusLibrary from '../../../MobileStatus/MobileStatusLibrary';
import IsServiceItem from '../../../ServiceItems/CreateUpdate/IsServiceItem';
import S4ServiceLibrary from '../../../ServiceOrders/S4ServiceLibrary';
import FSMSmartFormsLibrary from '../FSMSmartFormsLibrary';

export default async function IsAddSmartFormButtonVisible(context) {
    const binding = context.getPageProxy().binding;

    if (!FSMSmartFormsLibrary.isSmartFormsFeatureEnabled(context) || ValidationLibrary.evalIsEmpty(binding)) return Promise.resolve(false);

    let isVisible = false;

    if (binding['@odata.type'] === '#sap_mobile.S4ServiceItem') {
        const isServiceItemCompleted = await S4ServiceLibrary.isServiceObjectCompleted(context, binding);
        const isServiceItem = await IsServiceItem(context, binding);
        isVisible = !isServiceItemCompleted && isServiceItem;
    }

    if (binding['@odata.type'] === '#sap_mobile.S4ServiceOrder') {
        const isServiceItemCompleted = await S4ServiceLibrary.isServiceObjectCompleted(context, binding);
        isVisible = !isServiceItemCompleted;
    }

    if (binding['@odata.type'] === '#sap_mobile.MyWorkOrderOperation') {
        const isOperationCompleted = await MobileStatusLibrary.isMobileStatusComplete(context, 'MyWorkOrderOperations', binding.OrderId, binding.OperationNo);
        isVisible = !isOperationCompleted && (MobileStatusLibrary.isOperationStatusChangeable(context) || MobileStatusLibrary.isHeaderStatusChangeable(context));
    }

    if (binding['@odata.type'] === '#sap_mobile.MyWorkOrderHeader') {
        const isOrderCompleted = await MobileStatusLibrary.isMobileStatusComplete(context, 'MyWorkOrderHeaders', binding.OrderId);
        isVisible = !isOrderCompleted && (MobileStatusLibrary.isOperationStatusChangeable(context) || MobileStatusLibrary.isHeaderStatusChangeable(context));
    }

    return isVisible && !CommonLibrary.isEntityLocal(binding);
}
