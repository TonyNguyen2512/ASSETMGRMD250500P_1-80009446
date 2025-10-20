import { isCountedStatus } from './GetCountDate';

/**
* Describe this function...
* @param {IClientAPI} clientAPI
*/
export default function GetCountQuantity(clientAPI) {
    return isCountedStatus(clientAPI) && clientAPI.binding.Quantity && clientAPI.binding.UOM 
    ? `${clientAPI.binding.Quantity} ${clientAPI.binding.UOM}` 
    : '';
}
