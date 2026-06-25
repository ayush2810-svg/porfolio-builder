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
    summary:String,

    skills:[String],

    projects:[{
        title:String,
        description:String
    }],

    education:[{
        degree:String,
        field:String,
        institute:String,
        location:String,
        startYear:String,
        endYear:String,
        cgpa:String
    }],

    experience:[{
        company:String,
        role:String,
        location:String,
        startDate:String,
        endDate:String,
        description:String
    }],

    achievements:[{
        title:String,
        description:String
    }],

    certification:[{
        title:String,
        issuer:String,
        issueDate:String,
        credentialId:String
    }],

    languages:[String],

    links:{
            github:String,
            linkedin:String,
            portfolio:String,
            leetcode:String,
            hackerrank:String
        },

    template:{
        type:String,
        default:""
    }
},
{timestamps:true});

module.exports = mongoose.model("resume", resumeSchema);