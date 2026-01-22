import {User} from '../../models/userModel.js';
const getUser = async () =>{
  const users = await User.find({});
  return users.map(user => user._doc);
};
export {getUser};