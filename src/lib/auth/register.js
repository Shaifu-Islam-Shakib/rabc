import { User } from '../../models/userModel.js';


import { generateHash, matchHash } from '../../utils/hashing.js';
import { findUserByEmail, userExists, createUser } from '../user/create.js';
import { generateAccessatoken } from '../token/generateToken.js';
const register = async ({ name, email, password, role }) => {
  // Check if the username already exists
  if (await userExists(email)) {
    throw new Error('User already exists');
  }

  // Hash the password
  password = await generateHash(password);

  // Create the user in the database
  const { user, token } = await createUser({ name, password, email, role });

  return { user, token };
};


const login = async ({ email, password }) => {
  const user = await findUserByEmail(email);
  if (!user) throw new Error('Invalid Email');
  const result = await matchHash(password, user.password);
  if (!result) throw new Error('Invalid password');

  const data = await User.aggregate([
    {
      $match: { email }
    },
    {
      $lookup: {
        from: 'userpermissions',
        localField: '_id',
        foreignField: 'user',
        as: 'permissions'
      }
    },
    {
      $project: {
        _id: 1,
        name: 1,
        email: 1,
        role: 1,
        permissions: {
          $cond: {
            if: { $isArray: "$permissions" },
            then: { '$arrayElemAt': ['$permissions', 0] },
            else: []
          }
        }
      }
    },
    {
      $addFields: {
        'permissions': {
          'permissions': '$permissions.permissions'
        }
      }
    }
  ]);





  const payload = {
    name: user.name,
    email: user.email
  };

  const token = generateAccessatoken({ payload });
  return {data,token};
};
export { register, login };