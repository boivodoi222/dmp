class DeviceDisposal {
    constructor({
        DisposalID, 
        DeviceID, 
        DisposalDate, 
        Reason, 
        RemainingValue,
        ApprovedBy,
        Notes
    }) {
        this.DisposalID = DisposalID;
        this.DeviceID = DeviceID;
        this.DisposalDate = DisposalDate;
        this.Reason = Reason;
        this.RemainingValue = RemainingValue;
        this.ApprovedBy = ApprovedBy;
        this.Notes = Notes;
        }
    }
module.exports =  DeviceDisposal;