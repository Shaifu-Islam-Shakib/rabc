import * as adminService from '../../../../lib/admin/index.js';
const getPermission = async (req,res,next) =>{
  try {
    const permission = await adminService.getPermission();
    res.status(200).json({
      data:permission
    });
  } catch (e) {
    res.status(500).json({
      message:'internal servaer error'
    });
  }
};
export {getPermission};