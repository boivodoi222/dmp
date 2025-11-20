class Maintenance {
    constructor({
        MaintenanceID,
        DeviceID,
        MaintenanceDate,
        NextMaintenanceDate,
        MaintenanceType,
        Description,
        Status,
        CreatedAt,
        UpdatedAt,
    }) {
        this.MaintenanceID = MaintenanceID;
        this.DeviceID = DeviceID;
        this.MaintenanceDate = MaintenanceDate;
        this.NextMaintenanceDate = NextMaintenanceDate;
        this.MaintenanceType = MaintenanceType;
        this.Description = Description;
        this.Status = Status;
        this.CreatedAt = CreatedAt;
        this.UpdatedAt = UpdatedAt;
    }
}
module.exports =  Maintenance