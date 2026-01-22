import { RouterPermission } from '../../models/routerPermissionModel.js';
const addRoutePermission = async ({ endpoint, role, permission }) => {
  const permissions = await RouterPermission.findOneAndUpdate(
    {
      endpoint, role
    },
    {
      endpoint, role, permission
    },
    {
      upsert: true, new: true, setDefaultsOnInsert: true
    }
  );
  return permissions;
};
const getRoutePermission = async (endpoint) => {
  const result = await RouterPermission.find({ endpoint });
  if (!result) throw new Error('route not found');
  return result;
};
export { 
  addRoutePermission,
  getRoutePermission
  
};