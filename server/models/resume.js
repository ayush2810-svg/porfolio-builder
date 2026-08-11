const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    profileImage: {
        type: String,
    },
    portfolio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "portfolio"
    },
    fullname :{
        type: String,
    },
    title:{String},
    email:{String},
    phone:{String},
    location:{String},
    portfolio:{String},
    linkedin:{String},
    github:{String},
    summary:String,

    skills:[String],

    projects:[{
        title:String,
        description:String,
        technologies:[String]
    }],

    education:[{
        degree:String,
        field:String,
        institute:String,
        location:String,
        startYear:String,
        endYear:String,
        cgpa:String,
        coursework:[String]
    }],

    experience:[{
        company:String,
        role:String,
        employmentType:String,
        location:String,
        startDate:String,
        endDate:String,
        responsibilities:[String],
        technologies:[String]
    }],

    achievements:[String],

    certification:[{
        title:String,
        issuer:String,
        year:String
    }],

    languages:[{
        name:String,
        level:String
    }],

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