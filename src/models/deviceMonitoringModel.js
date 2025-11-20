class DeviceMonitoring {
  constructor({
    MonitoringID,
    DeviceID,
    LastOnline,
    UptimeMinutes,
    CPUUsagePercent,
    RAMUsagePercent,
    FreeDiskSpacePercent,
    TemperatureCPU,
    TemperatureGPU,
    NetworkInKB,
    NetworkOutKB,
    CollectedAt
  }) {
    this.MonitoringID = MonitoringID;
    this.DeviceID = DeviceID;
    this.LastOnline = LastOnline;
    this.UptimeMinutes = UptimeMinutes;
    this.CPUUsagePercent = CPUUsagePercent;
    this.RAMUsagePercent = RAMUsagePercent;
    this.FreeDiskSpacePercent = FreeDiskSpacePercent;
    this.TemperatureCPU = TemperatureCPU;
    this.TemperatureGPU = TemperatureGPU;
    this.NetworkInKB = NetworkInKB;
    this.NetworkOutKB = NetworkOutKB;
    this.CollectedAt = CollectedAt;
  }
}

module.exports =  DeviceMonitoring;
