
const bcrypt = require('bcryptjs');
const UserRepository = require('../repositories/userRepo');

class UserServices {
  async getAll() {
    return await UserRepository.getAll();
  }

  async getById(id) {
    return await UserRepository.getById(id);
  }

  async delete(id) {
    return await UserRepository.delete(id);
  }

  async update(id, data) {
    return await UserRepository.update(id, data);
  }



  async register(userData) {
    const bcrypt = require("bcryptjs");

    const pwd = userData.password || userData.Password;
    if (!pwd) throw new Error("Missing password");

    const hashedPassword = await bcrypt.hash(pwd, 10);

    const newUser = {
      FullName: userData.FullName ?? null,
      EmployeeID: userData.EmployeeID ?? null,
      DepartmentID: userData.DepartmentID ?? null,
      Role: userData.Role ?? "user",
      Username: userData.Username || userData.username,
      Password: hashedPassword,
      Email: userData.Email ?? null,
    };

    return await UserRepository.create(newUser);
  }



async login(Username, Password) {
  const user = await UserRepository.findByUsername(Username);
  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(Password, user.Password);
  if (!match) throw new Error("Invalid password");

  const jwt = require("jsonwebtoken");
  const JWT_SECRET = process.env.JWT_SECRET || "mysecret";

  const token = jwt.sign(
    { 
      id: user.UserID, 
      username: user.Username,
      role: user.Role,
    },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
  const { Password: pwd, ...userData } = user;

  return {
    token,
    user: userData
  };
}

}

module.exports = new UserServices();