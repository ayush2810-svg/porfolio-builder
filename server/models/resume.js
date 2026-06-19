const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    portfolio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "portfolio"
    },
    fullname :{
        type: String,
    },
    fullName:String,

    summary:String,

    skills:[String],

    projects:[{
        title:String,
        description:String
    }],

    education:[String],

    experience:[String],

    achievements:[String],

    languages:[String],

    template:{
        type:String,
        default:""
    }
},
{timestamps:true});

module.exports = mongoose.model("resume", resumeSchema);