const users = require('../Model/userSchema');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register User/Admin
exports.registerUser = async (req, res) => {
  const { name, email, mobile, location, password} = req.body;

  if(email === "admin@resquenet.com"){
    return res.status(403).json("admin cannot register via this route")
  }

  try {
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return res.status(409).json("Account already exists, please login!");
    }
// Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new users({
      name,
      email,
      mobile,
      location,
      password: hashedPassword,
      
    });

    await newUser.save();
    res.status(201).json(`${name} registered successfully`);
  } catch (err) {
    res.status(500).json( "Register request failed", + err );
  }
};

// Login User/Admin
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
   
  const AdminEmail ="admin@resquenet.com"
  const AdminPassword ="admin123"

  try {
    //admin login
    if(email===AdminEmail && password===AdminPassword){
        const token = jwt.sign(
            {userId:"admin",role:"Admin"},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )
        return res.status(200).json({
            user_data:{name:"admin",email:AdminEmail,role:"Admin"},
            jwt_token:token
        })
    }
    //user login
    const existingUser = await users.findOne({ email });
    if (!existingUser) {
      return res.status(401).json("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json("Invalid email or password");
    }

    const token = jwt.sign({ userId: existingUser._id , role:"User"},process.env.JWT_SECRET, { expiresIn: '1d' });

    

    res.status(200).json({
      user_data: {
        ...existingUser.toObject(),
        role:"User"
      },
      jwt_token: token
    });
  } catch (err) {
    res.status(500).json( "Login failed", + err);
  }
};
