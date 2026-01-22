
const onlyAdminAccessible = (req,res,next)  =>{
  try {
    if (req.user.role !== 1) {
    throw new Error('only admin have permission');
  }
  } catch (e) {
    return next(e);
  }
  next();

};
export {onlyAdminAccessible};