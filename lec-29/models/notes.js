
const mongoose = require("mongoose")
const note = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    auhtorName:{
        type: String
    },

    createdAt:{
        type: Date,
        default: Date.now,
        required: true
    },

    file:{
        data: Buffer,
        contentType: String

    },
    referenceLink:{
        type: String,
        

    },
    notes:{
        type:String,
        required: true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:user,
        required:true
    },

    category:{
        type: String,
        enum: ["General", "Shayari", "xyz"],
        required: true


    }


})

const noteSchema = mongoose.model("note", note)   
module.exports = noteSchema