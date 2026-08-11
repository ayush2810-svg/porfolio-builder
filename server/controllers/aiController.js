const ai =  require("../services/aiService");
const {improveSummaryAI} = require("../services/aiService");
const { atsAnalyser } = require("../services/aiService");
const resume = require("../models/resume");
const {parsePDF} = require("../services/resumeParser");
const {formatResumeToText} = require("../services/resumeFormatter");

exports.testAI = async(req, res) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "say hello to my geminie",
        });

        res.json({message:response.text});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}

exports.improveSummary = async(req, res) =>{
    try {
        const {summary} = req.body;
        
        if(!summary){
            return res.status(400).json({message:"Summary is required"});
        }

       const improvedSummary = await improveSummaryAI(summary);

        res.json({summary: improvedSummary})
    } catch (error) { 
        console.error(error)
         res.status(error.status || 500).json({
            success: false,
            message: error.message || "Something went wrong."
    });
    }
}

exports.checkAts = async(req, res) => {
    try {
        const {resume} = req.body;
        const resumeText = formatResumeToText(resume);
        const result = await atsAnalyser(resumeText);
        console.log(result);
        res.json(result)
    } catch (error) {
        console.log(error);
        return res.status(500).json({error:error.message})        
    }
}

exports.uploadResumeAts = async(req, res) => {
    try {
        if(!req.file){
            return res.status(400).json({message:"No file uploaded"});
        }
        const resumeText = await parsePDF(req.file.path); 
        const result = await atsAnalyser(resumeText);

        console.log(result);
        res.json(result);
    } catch (error) {
        console.log(error);

        if(error.status === 429 ||
            error.code === 429 ||
            error.message.includes("RESOURSE_EXHAUSTED") ||
            error.message.includes("quota")
        ){
            return res.status(429).json({
                message: "Rate limit exceeded. Please try again later."
            });
        }
        return res.status(500).json({message: "something went wrong", error: error.message});
    }
}