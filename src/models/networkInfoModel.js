class NetworkInfo {
  constructor({
    NetworkInfoID,
    DeviceID,
    IPAddress,
    MACAddress,
    WifiName,
    IsVPNConnected,
    IsDomainJoined,
    Hostname,
    NetworkAdapter
  }) {
    this.NetworkInfoID = NetworkInfoID;
    this.DeviceID = DeviceID;
    this.IPAddress = IPAddress;
    this.MACAddress = MACAddress;
    this.WifiName = WifiName;
    this.IsVPNConnected = IsVPNConnected;
    this.IsDomainJoined = IsDomainJoined;
    this.Hostname = Hostname;
    this.NetworkAdapter = NetworkAdapter;
  }
}

module.exports =  NetworkInfo;
