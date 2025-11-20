class InstalledSoftware {
  constructor({ SoftwareID, DeviceID, SoftwareName, Version, InstallDate }) {
    this.SoftwareID = SoftwareID;
    this.DeviceID = DeviceID;
    this.SoftwareName = SoftwareName;
    this.Version = Version;
    this.InstallDate = InstallDate;
  }
}

module.exports =  InstalledSoftware;
