class DeviceStatusHistory {
  constructor({ StatusHistoryID, DeviceID, StatusID, ChangedAt, ChangedBy, Notes }) {
    this.StatusHistoryID = StatusHistoryID;
    this.DeviceID = DeviceID;
    this.StatusID = StatusID;
    this.ChangedAt = ChangedAt;
    this.ChangedBy = ChangedBy;
    this.Notes = Notes;
  }
}

module.exports =  DeviceStatusHistory;
