import { error } from 'console';
import { User } from './auth.model.js';
import bcrypt from 'bcrypt';
import { generatedToken } from '../../utils/generateToken.js';

const registarUser = async (payLoad) => {
  const { name, email, password, role } = payLoad;

  const userExists = await User.findOne({ email });

  if (userExists) {
    throw new error('user already existis');
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    role,
    password: hashPassword,
  });

  return {
    id: user._id,
    name: user.name,
    email:user.email,
    role: user.role,
    token: generatedToken(user._id, user.role),
  };
};

// log in user

const LogInUser = async (payLoad) => {
  const { email, password } = payLoad;

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('password Not match');
  }

  const matchPassword=await bcrypt.compare(password,user.password);

  if(!matchPassword){
    throw new Error("password not match")
  }


  return {
    id:user._id,
    email:user.email,
    name:user.name,
    role:user.role,
    token:generatedToken(user._id,user.role)
  }


};

export const AuthService = { registarUser ,LogInUser};
