import express from 'express';
import { controller as adminController } from '../api/v1/admin/index.js';
import { controller as roleController } from '../api/v1/role/index.js';
import { controller as userController } from '../api/v1/user/index.js';
const router = express.Router();
import * as middlewear from '../middlewear/index.js';

// permission route
router.route('/permission')
  .post(middlewear.authentication,
    middlewear.onlyAdminAccessible,
    adminController.addPermission)
  .get(middlewear.authentication,
    middlewear.onlyAdminAccessible,
    adminController.getPermission);
router.route('/permission/:id')
  .patch(middlewear.authentication,
    middlewear.onlyAdminAccessible,
    adminController.updatePermission)
  .delete(middlewear.authentication,
    middlewear.onlyAdminAccessible, adminController.deletePermission);


// Role routes
router.route('/roles')
  .post(middlewear.authentication, middlewear.onlyAdminAccessible, roleController.addRole)
  .get(middlewear.authentication, middlewear.onlyAdminAccessible, roleController.getRole);

//user routes
router.route('/users')
  .post(middlewear.authentication, middlewear.onlyAdminAccessible, userController.createUser)
  .get(middlewear.authentication, middlewear.onlyAdminAccessible, userController.getUser);
// permission router
router.route('/routes')
  .put(adminController.addRoutePermission)
  .post(adminController.getRoutePermission);

export { router };