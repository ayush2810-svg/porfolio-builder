const Resume = require("../models/resume");
const Portfolio = require("../models/Portfolio");

const generateResume = async (req, res)=>{
    try {
        const portfolio = await Portfolio.findById(
            req.params.portfolioId
        );

        if(!portfolio){
            return res.status(404).json({message:"portfolio not found"});
        }

        const cleanSkills = [
        ...(portfolio.skills?.technical || []),
        ...(portfolio.skills?.nonTechnical || []),
        ...(portfolio.skills?.tools || [])
        ];

        const resume = await Resume.create({
            user:portfolio.user,
            portfolio:portfolio._id,
            fullname:portfolio.title,
            summary:portfolio.description,
            skills:cleanSkills,
            projects: portfolio.projects?.map((p) =>({
                title: p.name,
                description: p.description
            })) || [],

            education:portfolio.education,
            experience:portfolio.experience,
            achievements:portfolio.achievements,
            languages:portfolio.languages,
            certifications:portfolio.certifications
        });
        console.log("skills:", portfolio.skills)
        console.log(JSON.stringify(portfolio.skills, null, 2));
        res.status(201).json({message:"resume created", resume})
    } catch (error) {
        res.status(500).json({error:error.message});        
    }
};

const createResume = async(req, res) => {
    try {
        const resume = await Resume.create({
            user:req.user.id,
            fullname:"",
            summary:"",
            skills:[],
            projects:[],
            education:[],
            experience:[],
            achievements:[],
            languages:[],
            template:"template1"
        });
        res.status(201).json({resume});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}
const getResume = async (req, res)=>{
    try{

        console.log("REQ USER:", req.user);
        const resume = await Resume.find({
            user:req.user.id
        });

        console.log("REQ USER ID:", req.user.id);
        console.log("FOUND:", resume);
        res.json(resume);
    }catch(error){
        res.status(500).json({error:error.message});
    }
};
const deleteResume = async(req, res)=>{
    try {
        const resume = await Resume.findOneAndDelete({
            _id:req.params.id,
            user:req.user.id
        })
        if(!resume){
            res.status(404).json({message:"resume not found"});
        }

        res.status(200).json(resume)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
};

const getResumeById = async(req, res) =>{
    try {
        const resume = await Resume.findById(
           req.params.id
        );

        if(!resume){
            res.status(404).json({message:"resume not found"})
        };

        res.json(resume);
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

const updateResume = async(req, res) =>{
    try {
        const resume  = await Resume.findOneAndUpdate({
                _id:req.params.id,
                user:req.user.id
            },
            req.body,
            {
                new:true
            }    
        );

        if(!resume){
            return res.status(404).JSON({message:"Resume not found"})
        }

        res.status(200).json(resume)
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}

module.exports = {generateResume,createResume, getResume, deleteResume, getResumeById, updateResume}