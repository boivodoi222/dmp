class DeviceAlert {
  constructor({ 
    AlertID, 
    DeviceID, 
    AlertType, 
    Message, 
    Severity, 
    DetectedAt, 
    IsResolved, 
    ResolvedAt,
  }) {
    this.AlertID = AlertID;
    this.DeviceID = DeviceID;
    this.AlertType = AlertType;
    this.Message = Message;
    this.Severity = Severity;
    this.DetectedAt = DetectedAt;
    this.IsResolved = IsResolved;
    this.ResolvedAt = ResolvedAt;
  }
}

module.exports =  DeviceAlert;
