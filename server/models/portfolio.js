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
            type: String,
            default:""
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
            type:String,
            default:""
        }],
        achievements:[{
            type:String,
            default:""
        }],
        careerObjective:[{
            type:String,
            default:""
        }],
        certifications:[{
            type:String,
            default:""
        }],
        languages:[{
            type:String,
            default:""
        }],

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