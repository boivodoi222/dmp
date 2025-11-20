class DeviceAssignment {
  constructor({
    AssignmentID,
    DeviceID,
    UserID,
    AssignedDate,
    ReturnedDate,
    Notes
  }) {
    this.AssignmentID = AssignmentID;
    this.DeviceID = DeviceID;
    this.UserID = UserID;
    this.AssignedDate = AssignedDate;
    this.ReturnedDate = ReturnedDate;
    this.Notes = Notes;
  }
}

module.exports =  DeviceAssignment;
