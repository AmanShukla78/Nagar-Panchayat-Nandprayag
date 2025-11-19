const mongoose = require('mongoose')

const dbConnect = async() =>{
  try{
      await mongoose.connect(process.env.MONGO_URL)
      console.log("Connected to Database :")
  }
  catch(error){
    console.log("Error to connect Database : ",error)
  }
}

module.exports = dbConnect