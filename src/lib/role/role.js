import { Role } from '../../models/roleModel.js';
const addRole = async ({ name, value }) => {
  const isExist = await Role.findOne({
    name: {
      $regex: name,
      $options: 'i'
    }
  });
  if (isExist) throw new Error(`role is already exist with the name: ${name}`);
  const role = new Role({
    name,
    value
  });
  await role.save();
  return role;
};
const getRole = async () => {
  const role = await Role.find({
    value:{
      $ne:1//1 = admin
    }
  });
  return role;
};
const updateRole = async () => { };
const deleteRole = async () => { };

export {
  addRole,
  getRole,
  updateRole,
  deleteRole
};