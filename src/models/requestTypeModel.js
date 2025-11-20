class RequestType{
    constructor({
        RequestTypeID,
        RequestTypeName, 
        Description
    }) {
        this.RequestTypeID = RequestTypeID;
        this.RequestTypename = RequestTypeName;
        this.Description = Description;
}}
module.exports =  RequestType;