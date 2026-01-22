import * as userService from '../../../../lib/user/index.js';
const getUser = async (req,res,next) => {
  try {
    const user = await userService.getUser();
  res.status(200).json({
    message: 'fetch user successfully',
    data: user
  });
  } catch (e) {
    next(e);
  }
};
export { getUser };