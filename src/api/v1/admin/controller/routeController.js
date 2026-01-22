import * as adminController from '../../../../lib/admin/index.js';
const addRoutePermission = async (req, res, next) => {
  const { endpoint, role, permission } = req.body;
  const permissions = await adminController.addRoutePermission({ endpoint, role, permission });
  res.status(201).json({
    message: 'router permission created or updayed successfully',
    data: permissions
  });
};
const getRoutePermission = async (req, res, next) => {
  try {
    const { endpoint } = req.body;
    const result = await adminController.getRoutePermission(endpoint);
    res.status(200).json({
      data: result
    });
  } catch (e) {
    next(e)
  }
};
export { addRoutePermission, getRoutePermission };