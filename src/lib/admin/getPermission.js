import {Permission} from '../../models/permissionModel.js';
const getPermission = async () => {
    const permission = await Permission.find({});
    return permission.map(p => p._doc);
  
};
export {getPermission};