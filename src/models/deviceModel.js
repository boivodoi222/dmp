class Device {
  constructor({
    DeviceID,
    DeviceCode,
    DeviceName,
    DeviceTypeID,
    SerialNumber,
    AssetTag,
    Notes,
    CreatedAt,
    UpdatedAt,
    PurchaseDate,
    LocationID,
    Supplier,
    InventoryEntryDate,
  }) {
    this.DeviceID = DeviceID;
    this.DeviceCode = DeviceCode;
    this.DeviceName = DeviceName;
    this.DeviceTypeID = DeviceTypeID;
    this.SerialNumber = SerialNumber;
    this.AssetTag = AssetTag;
    this.Notes = Notes;
    this.CreatedAt = CreatedAt;
    this.UpdatedAt = UpdatedAt;
    this.PurchaseDate = PurchaseDate;
    this.LocationID = LocationID;
    this.Supplier = Supplier;
    this.InventoryEntryDate = InventoryEntryDate;
  }
}

module.exports =  Device;
