const mongoose = require('mongoose')

const contact = new mongoose.Schema({
  name : {type: String , required : true},
  email : {type: String , required:true},
  number : {type : String, required:true},
  query : {type : String , required:true},
  role : {
    type : String,
    enum : ['user'], default : "user"
  }
})
 
const query = mongoose.model("query",contact)

module.exports = query