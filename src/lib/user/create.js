import { User } from '../../models/userModel.js';
import { Permission } from '../../models/permissionModel.js';
import { UserPermission } from '../../models/userPermissionModel.js';
import { generateAccessatoken } from '../token/generateToken.js';
const findUserByEmail = async (email) => {
  const user = await User.findOne({ email });

  return user ? user : false;
};
const userExists = async (email) => {
  const user = await findUserByEmail(email);
  return user ? true : false;
};
const createUser = async ({ name, email, password, role }) => {
  const user = new User({
    name,
    email,
    password,
    role
  });
  const defaultPermission = await Permission.find({
    is_default: 1
  });
  if (defaultPermission.length > 0) {
    const permissionArray = [];
    defaultPermission.forEach(permission => {
      permissionArray.push({
        resource: permission.permission_name,
        permission: [0, 1, 2, 3]
      });
    });
    const userPermission = new UserPermission({
      user: user._id,
      permission: permissionArray
    });
    userPermission.save();
  }
await  user.save();

  const payload = {
    name: user.name,
    email: user.email
  };
  //generate token
  const token = generateAccessatoken({ payload });
  return { user, token };

};
export { findUserByEmail, userExists, createUser };