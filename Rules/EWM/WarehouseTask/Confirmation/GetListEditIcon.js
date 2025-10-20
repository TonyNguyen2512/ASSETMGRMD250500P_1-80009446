import IsAndroid from '../../../Common/IsAndroid';

export default function GetListEditIcon(context) {
    const wtstatus = context.binding?.WTStatus;
    if (wtstatus !== 'C') {
        if (IsAndroid(context)) {
            return '/SAPAssetManager/Images/edit-accessory.android.png';
        } else {
            return '/SAPAssetManager/Images/edit-accessory.ios.png';
        }
    }
    return '';
}
