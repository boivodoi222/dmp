
class Request {
    constructor({
        RequestID,
        RequestTypeID,
        RequestedBy,
        RequestDate,
        Description,
        ApprovedBy,
        ApprovalDate,
        Status,
    }) {
        this.RequestID = RequestID;
        this.RequestTypeID = RequestTypeID;
        this.RequestedBy = RequestedBy;
        this.RequestDate = RequestDate;
        this.Description = Description;
        this.ApprovedBy = ApprovedBy;
        this.ApprovalDate = ApprovalDate;
        this.Status = Status;
}}
module.exports =  Request;