class User {
  constructor({ 
    UserID, 
    FullName , 
    EmployeeID, 
    DepartmentID, 
    Role, 
    Password, 
    Username,
  Email
 }) {
    this.UserID = UserID;
    this.FullName = FullName;
    this.EmployeeID = EmployeeID;
    this.DepartmentID = DepartmentID;
    this.Role = Role;
    this.Password = Password;
    this.Username = Username;
    this.Email = Email;
  }
}
module.exports =  User;