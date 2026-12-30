const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ _id: user._id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const loginUser = async (req, res)=>{
  try{
  const {email, password} = req.body;

  const user = await User.findOne({email});
  if(!user){
    return res.status(400).json({message: "Invalid email or password"});
  }
  const match = await bcrypt.compare(password, user.password);
  if(!match){
    return res.status(400).json({message: "Invalid email or password"});
  }
  const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "7d"});
  res.json({id: user._id,name: user.name, email: user.email, token});
}catch(error){
  res.status(500).json({message: error.message});
  
}
}

module.exports = { registerUser, loginUser };