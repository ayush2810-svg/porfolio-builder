const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"user",
        },
        title:{
            type:String,
        },
        description:{
            type:String
        },
        profileImage:{
            type:String
        },
        location:{
            type:String
        },
        projects:[{
            name:String,
            description:String,
            techStack:[String],
            github:String,
            live:String,
            image:String
        }],
        skills:{
            technical:[String],
            nonTechnical:[String],
            tools:[String]
        },
        contact : {
            email: String,
            phone: String,
            github: String,
            linkedin: String,
        },
        education:[{
            degree:String,
            field:String,
            institute:String,
            location:String,
            startYear:String,
            endYear:String,
            cgpa:String
        }],
        resume:{
            type:String
        },
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft"
        },
        slug: {
            type: String,
            unique: true
        },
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
        careerObjective:{
            type:String,
            default:""
        },
        certifications:[{
            title:String,
            issuer:String,
            issueDate:String,
            credentialId:String
        }],
        languages:[{
            type:String,
            default:""
        }],

        links:{
            github:String,
            linkedin:String,
            portfolio:String,
            leetcode:String,
            hackerrank:String
        },
        theme: {
            primaryColor: String,
            secondaryColor: String,
            backgroundColor: String
        },
        template:{
            type:String,
            default:""
        },
    },
    {timestamps:true}
);
module.exports = mongoose.model("Portfolio", PortfolioSchema);  