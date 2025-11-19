require('dotenv').config();
const express = require('express')
const app = express();
const routes = require('./routers/userRouter')
const dbConnect = require('./config/dbcon')
const cors = require('cors')
const adminRouter = require('./routers/adminRouter')

dbConnect(); // connect to Database

app.use(express.json()) // Data is coming from client as JSON
app.use(cors())

app.use("/api/users",routes)  //user routers hai
app.use("/api/admin", adminRouter) //admin routers hai 

app.listen(process.env.PORT,()=>{
  console.log("Sever Started..");
})