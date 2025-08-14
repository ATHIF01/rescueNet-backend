const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
     mobile:{
        type:String
    },
    location:{
        type:String
    },
    password:{
        type:String,
        require:true
    },
    role: {
    type: String,
    default: 'User'
  }
    
})

const users = mongoose.model('users',userSchema)
module.exports = users