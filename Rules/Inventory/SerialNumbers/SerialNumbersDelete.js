import IsAndroid from '../../Common/IsAndroid';
import libCom from '../../Common/Library/CommonLibrary';
import SerialNumberEnabled from './SerialNumberEnabled';
import SerialNumDisable from './SerialNumDisable';

export default function SerialNumbersDelete(context) {
    const target = context.getPageProxy().getActionBinding();
    const serialNumbers = libCom.getStateVariable(context, 'SerialNumbers');
    let TempLine_SerialNumbers = [];
    const changedSerialNumbers = serialNumbers.actual.filter(
        (item) => item.SerialNumber !== target.SerialNumber,
    );
    const quantityPicker = context
        .getPageProxy()
        .getControl('SectionedTable')
        .getControl('BaseQuantityUOM');
    const quantityValue = quantityPicker.getValue().split(' ');
    const ScanButton = context.getPageProxy().getControl('SectionedTable').getControl('ScanButton');
    const addSerial = context.getPageProxy().getControl('SectionedTable').getControl('SerialButton');

    if (changedSerialNumbers.length) {
        TempLine_SerialNumbers = changedSerialNumbers.filter(item => item.selected);
    }
    let totalCount = quantityValue[0] - TempLine_SerialNumbers.length;
    if (target.selected) {
        ScanButton.setTitle(context.localizeText('scan_serial_number', [totalCount]));
        SerialNumDisable(context, true);
        addSerial.setEnabled(SerialNumberEnabled(context));
    }
    libCom.setStateVariable(context, 'SerialNumbers', {
        actual: changedSerialNumbers,
        initial: serialNumbers.initial,
    });
    context
        .getPageProxy()
        .getControl('SectionedTable')
        .getSection(
            `${IsAndroid(context)
                ? 'SerialNumbersObjectTableAndroid'
                : 'SerialNumbersObjectTable'
            }`,
        )
        .redraw();
}
