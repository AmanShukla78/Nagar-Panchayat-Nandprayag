const mongoose = require('mongoose')
 
//now schema create
const user = new mongoose.Schema({
  name : {type : String },
  email : {type : String, required : true},
  password : {type : String , required : true},
  role: {
    type: String,
    enum: ["user", "admin", "editor"],
    default: "user"
  }
}) 

//model
const NewUser = mongoose.model("NewUser",user)

module.exports = NewUser;