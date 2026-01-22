import * as adminService from '../../../../lib/admin/index.js';
const deletePermission = async (req,res,next) =>{
  try {
    const {id} = req.params;
  if (!id) throw new Error('Id is not found');
  const permission = await adminService.deletePermission(id);
  res.status(403).json({
    message:'deleted successfully'
  })
  } catch (e) {
    next(e);
  }
};
export {deletePermission};