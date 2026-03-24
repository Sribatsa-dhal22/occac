const express = require("express")
const mongosh = require("mongoose")
const app = express();

mongoose.connect()
  .then(() => console.log('Connected!'));

//get api
app.get("/chintu",(req,res)=>{
    res.send("hello chintu")
})

app.listen(8000,()=>{
    console.log("server is started")
})