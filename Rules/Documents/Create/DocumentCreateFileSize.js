import common from '../../Common/Library/CommonLibrary';

/**
* Get attached file size
* @param {IClientAPI} context
*/
export default function DocumentCreateFileSize(context) {
    const fs = context.nativescript.fileSystemModule;

    const filename = common.getStateVariable(context, 'attachmentProps').FileName;
    return String(fs.File.fromPath((fs.path.join(fs.knownFolders.temp().path, filename))).size).padStart(12, '0');
}
