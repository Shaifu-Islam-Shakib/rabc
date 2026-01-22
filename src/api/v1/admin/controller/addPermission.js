import * as adminService from '../../../../lib/admin/index.js';
const addPermission = async (req, res, next) => { const {permission_name,is_default} = req.body;
  const permission = await adminService.addPermission({permission_name,is_default});
  res.status(201).json({
    msg:'permission added',
    data: permission
  })
};
export { addPermission };