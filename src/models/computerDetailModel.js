class ComputerDetail {
  constructor({
    ComputerID,
    DeviceID,
    CPUInfo,
    RAM_GB,
    Storage_GB,
    StorageType,
    ScreenSize,
    IsLaptop,
    HasBattery,
    HasWebcam,
    HasFingerprint,
    TouchScreen
  }) {
    this.ComputerID = ComputerID;
    this.DeviceID = DeviceID;
    this.CPUInfo = CPUInfo;
    this.RAM_GB = RAM_GB;
    this.Storage_GB = Storage_GB;
    this.StorageType = StorageType;
    this.ScreenSize = ScreenSize;
    this.IsLaptop = IsLaptop;
    this.HasBattery = HasBattery;
    this.HasWebcam = HasWebcam;
    this.HasFingerprint = HasFingerprint;
    this.TouchScreen = TouchScreen;
  }
}

module.exports =  ComputerDetail;
