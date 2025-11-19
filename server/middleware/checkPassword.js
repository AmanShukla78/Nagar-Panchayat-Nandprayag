const checkPassword = (req,res,next) =>{
  if(!req.body.pass){
    res.status(404).json({
      status: 0,
      msg: "Password Not Found"
    })
  }
  else if(req.body.pass !== process.env.PASS){
    res.status(401).json({
      status : 0,
      msg : "Password Invalid"
    })
  }
  next() // Go to next route
}

module.exports = checkPassword;