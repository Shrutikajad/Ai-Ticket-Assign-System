import express from 'express'
import connectDB from './src/config/db.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express()

const Port = 3000 || process.env.Port

connectDB()

app.get('/',(req,res)=>{
    res.send("Welcome to Ai Ticket System");
    console.log("Welcome to Ai Ticket System");
    
})

app.listen(Port,(req,res)=>{
    console.log(`Server is running on Port : ${Port}`);
})