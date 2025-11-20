class OSInfo {
  constructor({ OSInfoID, DeviceID, OSName, OSVersion, IsActivated, LastWindowsUpdate, ProductKeyStatus }) {
    this.OSInfoID = OSInfoID;
    this.DeviceID = DeviceID;
    this.OSName = OSName;
    this.OSVersion = OSVersion;
    this.IsActivated = IsActivated;
    this.LastWindowsUpdate = LastWindowsUpdate;
    this.ProductKeyStatus = ProductKeyStatus;
  }
}
module.exports =  OSInfo;
