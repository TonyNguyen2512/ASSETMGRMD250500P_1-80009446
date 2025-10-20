import libCom from '../../Common/Library/CommonLibrary';
import SerialNumDisable from './SerialNumDisable';
import IsAndroid from '../../Common/IsAndroid';
import SerialNumberEnabled from './SerialNumberEnabled';

export default function SerialNumbersSelected(context) {
    const objectType = libCom.getStateVariable(context, 'IMObjectType');
    const target = context.getPageProxy().getActionBinding();
    const serialNumbers = libCom.getStateVariable(context, 'SerialNumbers');
    let TempLine_SerialNumbers = serialNumbers.actual.filter(item => item.selected);
    const quantity = context.getPageProxy().binding?.EntryQuantity;
    const issueTransferRecipient =
        objectType === 'ADHOC' || objectType === 'TRF' || objectType === 'MAT';
    const addSerial = context.getPageProxy().getControl('SectionedTable').getControl('SerialButton');
    const ScanButton = context.getPageProxy().getControl('SectionedTable').getControl('ScanButton');

    if (!Number(quantity) && !target.selected && !issueTransferRecipient || target.Description) {
        return null;
    }

    const actualNumbers = serialNumbers.actual.map((item) => {
        if (item.SerialNumber === target.SerialNumber) {
            item.selected = !item.selected && TempLine_SerialNumbers.length < quantity;
        }

        return item;
    });

    let totalCount = quantity - TempLine_SerialNumbers.length;
    if (!issueTransferRecipient) {
        if (actualNumbers.length) {
            TempLine_SerialNumbers = actualNumbers.filter(item => item.selected);
        }
        if (TempLine_SerialNumbers.length >= quantity) {
            SerialNumDisable(context, false);
            addSerial.setEnabled(false);
        } else {
            SerialNumDisable(context, true);
            addSerial.setEnabled(SerialNumberEnabled(context));
        }
    }

    if (totalCount !== quantity - TempLine_SerialNumbers.length) {
        totalCount = quantity - TempLine_SerialNumbers.length;
        ScanButton.setTitle(context.localizeText('scan_serial_number', [totalCount]));
    }

    libCom.setStateVariable(context, 'SerialNumbers', {
        actual: actualNumbers,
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
