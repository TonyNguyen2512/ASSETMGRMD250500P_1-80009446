/**
* Describe this function...
* @param {IClientAPI} clientAPI
*/
export default function PhysicalInventoryProduct(clientAPI) {
    return `${clientAPI.binding.ProductID} - ${clientAPI.binding.ProductDescription}`;
}
