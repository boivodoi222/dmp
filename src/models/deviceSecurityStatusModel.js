class DeviceSecurityStatus {
  constructor({
    SecurityStatusID,
    DeviceID,
    FirewallEnabled,
    BitLockerEnabled,
    AntivirusInstalled,
    UsbPortEnabled,
    RemoteDesktopEnabled,
    LastScanDate,
    Notes
  }) {
    this.SecurityStatusID = SecurityStatusID;
    this.DeviceID = DeviceID;
    this.FirewallEnabled = FirewallEnabled;
    this.BitLockerEnabled = BitLockerEnabled;
    this.AntivirusInstalled = AntivirusInstalled;
    this.UsbPortEnabled = UsbPortEnabled;
    this.RemoteDesktopEnabled = RemoteDesktopEnabled;
    this.LastScanDate = LastScanDate;
    this.Notes = Notes;
  }
}

module.exports =  DeviceSecurityStatus;
