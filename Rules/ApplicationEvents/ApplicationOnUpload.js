import libCom from '../Common/Library/CommonLibrary';

export default function ApplicationOnUpload(clientAPI) {
    const uploadInProgress = libCom.getStateVariable(clientAPI, 'UploadInProgress');
    if (uploadInProgress || uploadInProgress === 'true') {
        return clientAPI.executeAction('/SAPAssetManager/Actions/UploadInProgress.action');
    }
    const unsent = clientAPI.getGlobalDefinition('/SAPAssetManager/Globals/Personalization/DeltaSync/RequestQueueUnsent.global').getValue();
    const failed = clientAPI.getGlobalDefinition('/SAPAssetManager/Globals/Personalization/DeltaSync/RequestQueueFailed.global').getValue();
    return clientAPI.count('/SAPAssetManager/Services/AssetManager.service', 'RequestQueue', `$filter=(Status eq '${unsent}' or Status eq '${failed}')`).then(function(pendingEntitiescount) {
        if (pendingEntitiescount > 0) {
            libCom.setStateVariable(clientAPI, 'UploadInProgress', true);
            return clientAPI.executeAction('/SAPAssetManager/Actions/UploadDataProgressBannerMessage.action');
        }
        return clientAPI.executeAction('/SAPAssetManager/Actions/NoDataToUploadMessage.action');
    });
}
