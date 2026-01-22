import {verifyToken} from '../lib/token/generateToken.js';
import {findUserByEmail} from '../lib/user/create.js';
const authentication = async (req,res,next) => {
  const token = req.header('authorization')?.replace('Bearer ','');
  
  if(!token) throw new Error('You are not looged in');
  const decodeToken = verifyToken({token});
  const user = await findUserByEmail(decodeToken.email);
  if(!user) throw new Error('Token is not valid');
  const payload = {...user._doc};
  delete payload.password;
  
  req.user = payload;
  next();
  
};
export {authentication};