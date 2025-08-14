import mongoose from "mongoose";

const ticketSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    status:{
        type:String,
        enum:["open","in-progress","resolved","closed"],
        default:"open"
    },

    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
    },

    aiDeatails:{
        enrichedDescription: { type: String }, // AI-expanded description
        suggestedDepartment: { type: String }, // AI-detected dept
        confidenceScore: { type: Number }, 
    },
    assignedTo: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    },
    createdAt: { 
        type: Date,
         default: Date.now 
    },
    updatedAt: { 
        type: Date,
         default: Date.now 
    },

})

export const Ticket = mongoose.model("Ticket", ticketSchema)