/**
* This function enables/disables the serial number field
* @param {IClientAPI} context
*/
import libVal from '../../Common/Library/ValidationLibrary';
import libCom from '../../Common/Library/CommonLibrary';
export default function SerialNumberEnabled(context) {
    const quantity = libCom.getStateVariable(context, 'OpenQuantity');
    if (context.getPageProxy().getControl('SectionedTable') && !!quantity) {
        const serialPicker = context.getPageProxy().getControl('SectionedTable').getControl('SerialNum').getValue();
        return !(libVal.evalIsEmpty(serialPicker));
    } else {
        return false;
    }
}
