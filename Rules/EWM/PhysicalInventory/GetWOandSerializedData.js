/**
* This function returns the Warehouse Order,batch and Serialized data for the Physical Inventory list item
* @param {IClientAPI} clientAPI
*/
export default function GetWOandSerializedData(clientAPI) {
    let returnValue = clientAPI.binding?.WarehouseOrder || '';

    if (clientAPI.binding?.Batch) {
        returnValue += `, ${clientAPI.localizeText('pi_batch')}`;
    }
    if (clientAPI.binding?.Serialized) {
        returnValue += `, ${clientAPI.localizeText('pi_serialized')}`;
    }

    return returnValue;
}
