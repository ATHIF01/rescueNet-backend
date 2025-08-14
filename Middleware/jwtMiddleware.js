// const jwt = require('jsonwebtoken')

// const jwtMiddleware = (req,res,next)=>{
//     const token = req.headers['authorization'].split(' ')[1]

//      try{
//         const jwtResponse = jwt.verify(token,"userSecretkey")
//         console.log("jwt response :",jwtResponse);
//         req.payload = jwtResponse.userId
//         next()
//     } 
//     catch(err){
//         res.status(401).json("Authorization failed,please login again")
//     }
// }
// module.exports = jwtMiddleware

// jwtMiddleware.js
const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided or invalid format' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    }
    return res.status(500).json({ message: 'Failed to authenticate token' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.userRole === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Admin access required' });
  }
};
