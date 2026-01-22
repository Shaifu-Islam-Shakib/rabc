import jwt from 'jsonwebtoken';
const generateAccessatoken = ({payload,algorithm = 'HS256',secret = process.env.ACCESS_TOKEN_SECRET}) =>{
  try {
    return jwt.sign(payload,secret,{
      algorithm,
      expiresIn:process.env.ACCESS_TOKEN_EXPIRES
    });
  } catch (e) {
    console.log(e.message);
  }
};

const verifyToken = ({token,algorithm='HS256', secret = process.env.ACCESS_TOKEN_SECRET}) => {
  try {
    return jwt.verify(token, secret,{
      algorithm:[algorithm]
    });
  } catch (e) {
    console.log(e.message);
  }
};
export {generateAccessatoken,verifyToken};