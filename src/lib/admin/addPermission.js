import {Permission} from '../../models/permissionModel.js';
const addPermission = async ({permission_name,is_default}) =>{
  const permissionExists = await Permission.findOne({permission_name});
  if (permissionExists) {
    throw new Error(`${permission_name} already exist`);
  }
  const payload ={
    permission_name
  };
  if(is_default){
    payload.is_default = is_default;
  }
  const permission = new Permission(payload);
  return await permission.save();
  
};
export {addPermission};
