import * as adminService from '../../../../lib/admin/index.js';
const updatePermission = async (req,res,next) =>{
  try {
    const {id} = req.params;
  if (!id) throw new Error('Id is not found');
const {is_default,permission_name} = req.body;
const permission = await adminService.updatePermission(id,{defaults:parseInt(is_default),permission_name});
res.status(200).json({
  message:'Updated successfully',
  data: permission
  
})
  } catch (e) {
    next(e);
  }};
export {updatePermission};