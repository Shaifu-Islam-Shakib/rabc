import { register } from '../../../../lib/auth/register.js';
const signin = async (req, res, next) => {
try {
  const {name,email,password,role} = req.body;
  const {user,token} = await register({name,email,password,role});
  res.status(201).json({
    message:'User created successfully',
    token:token
  });
} catch (e) {
  next(e);
}
};
export { signin };
