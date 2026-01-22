import { Permission } from '../../models/permissionModel.js';
const deletePermission = async (id) => { 
  const permission = await Permission.findByIdAndDelete({_id:id});
  console.log(permission);
  return true;
};
export { deletePermission };