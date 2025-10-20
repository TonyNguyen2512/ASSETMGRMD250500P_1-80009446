import libCom from '../../Common/Library/CommonLibrary';
import libLocal from '../../Common/Library/LocalizationLibrary';

export default function SerialNumberQuantityError(context) {
    const actualNumbers = libCom.getStateVariable(context, 'SerialNumbers').actual;
    let TempLine_SerialNumbers = [];
    if (actualNumbers.length) {
        TempLine_SerialNumbers = actualNumbers.filter(item => item.selected);
    }
    let serialCount = libLocal.toNumber(context, TempLine_SerialNumbers.length);
    let quantity = context.getPageProxy().binding.EntryQuantity;
    let message = context.localizeText('serial_number_count', [serialCount, quantity]);
    return message;
}
