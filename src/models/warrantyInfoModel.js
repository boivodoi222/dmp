class WarrantyInfo {
  constructor({ WarrantyID, DeviceID, PurchaseDate, WarrantyExpiryDate, WarrantyProvider, Notes }) {
    this.WarrantyID = WarrantyID;
    this.DeviceID = DeviceID;
    this.PurchaseDate = PurchaseDate;
    this.WarrantyExpiryDate = WarrantyExpiryDate;
    this.WarrantyProvider = WarrantyProvider;
    this.Notes = Notes;
  }
}
module.exports =  WarrantyInfo;
