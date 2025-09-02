const express = require('express')

const app = express()   // server create ho gaya

// creating Api
app.get('/home',(req,res)=>{
  res.send('welcome to the home page')
}) // server ko programe kar diya

app.get('/about',(req,res)=>{
  res.send('welcome to the about page')
}) // server ko programe kar diya

app.listen(3000,()=>{
    console.log('server is running on port 3000')
}) // server start ho gaya