class DeviceRepair {
    constructor({
        RepairID,
        DeviceID,
        RepairBy,
        AssignedTo,
        IssueDescription,
        RepairStartDate,
        RepairEndDate,
        RepairCost,
        Notes
    }) {
        this.RepairID = RepairID;
        this.DeviceID = DeviceID;
        this.RepairBy = RepairBy;
        this.AssignedTo = AssignedTo;
        this.IssueDescription = IssueDescription;
        this.RepairStartDate = RepairStartDate;
        this.RepairEndDate = RepairEndDate;
        this.RepairCost = RepairCost;
        this.Notes = Notes;

    }
}
module.exports =  DeviceRepair;