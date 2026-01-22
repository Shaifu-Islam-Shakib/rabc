import {Permission} from '../../models/permissionModel.js';
const updatePermission = async (id,{defaults,permission_name}) =>{
  const permission = await Permission.findOne({_id:id});
  if(!permission) throw new Error('Permission not found');
  const isExist = await Permission.findOne({
    _id:{$ne:id},
    permission_name
  });
  if(isExist) throw new Error(`Permission name already assign to another permission `);
  permission.is_default = defaults ?? permission.is_default;
 await permission.save(); 
 return permission;
};
export {updatePermission};