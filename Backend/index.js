import express from 'express'

const app = express()

const Port = 3000 || process.env.Port

app.get('/',(req,res)=>{
    res.send("Welcome to Ai Ticket System");
    console.log("Welcome to Ai Ticket System");
    
})

app.listen(Port,(req,res)=>{
    console.log(`Server is running on Port : ${Port}`);
})