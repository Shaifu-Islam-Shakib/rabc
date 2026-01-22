import * as authService from '../../../../lib/auth/index.js';


const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const { user, token } = await authService.register({ name, email, password, role });

    res.status(201).json({
      message: `${user.name} created successfully`,
      data: user,
      token:token
    });
  } catch (e) {
    next(e);
  }
};
export { createUser };