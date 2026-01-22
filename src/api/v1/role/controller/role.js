import * as roleService from '../../../../lib/role/index.js';
const addRole = async (req, res, next) => {
  try {
    const { name, value } = req.body;
    const role = await roleService.addRole({ name, value });
    res.status(201).json({
      message: 'role created successfully',
      data: role
    });
  } catch (e) {
    next(e);
  }
};
const getRole = async (req, res, next) => {
  const role = await roleService.getRole();
  res.status(200).json({
    message: 'fetch role data successfully',
    data: role
  });
};
const updateRole = async (req, res, next) => { };
const deleteRole = async (req, res, next) => { };

export {
  addRole,
  getRole,
  updateRole,
  deleteRole
};