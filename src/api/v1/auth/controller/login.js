import {login as loginService} from '../../../../lib/auth/register.js';
const login = async (req,res,next) =>{
  const {email,password} = req.body;
  if (!email || !password) throw new Error('Email or Password is missing');
  const {data,token} = await loginService({email,password});
  
  res.status(200).json({
   message: 'Login to the account successsfully',
  token:token,
data
  });
};
export{login};