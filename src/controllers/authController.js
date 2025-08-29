import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const generateToken = (userId) => {
  return jwt.sign(
    {id: userId},
    process.env.JWT_SECRET,
    {expiresIn: '30d'},
  );
};

//api/auth/register
export const register = async ( req, res ) => {
  try {

    const { fullName, email, password, role } = req.body;

    const userExist = await User.findOne({ email });
    if(userExist) {
      return res.status(400).json({ message: 'User already exist' });
    }

    const user = new User({ fullName, email, password, role });
    await user.save();

    return res.status(201).json({
      message: 'Register sucessfully',
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch(err) {
    console.error('Register error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//api/auth/login
export const login = async ( req, res ) => {
  try {

    const { email, password,  } = req.body;

    const user = await User.findOne({ email });

    if(user && (await user.matchPassword(password))) {
      res.json({
        message: 'Login successfully',
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      })
    } else {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch(err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//api/auth/profile
export const getProfile = async ( req, res ) => {
  try {
    const user = await User.findById(req.user._id);

    if(!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({
      message: 'Get profile successfull',
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });
  } catch ( err) {
    console.error('Get profile error:', err.message);
    return res.status(500).json({ message: 'Server error' })
  } 
};