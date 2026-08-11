const {GoogleGenAI} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});
const improveSummaryAI = async(summary) => {
    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:`
        You are an expert resume writer.
        Rewrite the following professional summary.

        Rules:
        - ATS friendly
        - Professional
        - Maximum 70 words
        - No bullet points
        - Improve grammar
        - Return ONLY the rewritten summary.

        Summary: ${summary}`
    });

    return response.text;
};

const portfolioToResumeAI = async(portfolio) => {

    const response = await ai.models.generateContent({
        
        model:"gemini-2.5-flash",
        contents:`
        You are an expert ATS Resume Writer.

        Convert the following portfolio into a professional resume.

        Rules:

        - Professional tone.
        - ATS Friendly.
        - Improve grammar.
        - Do NOT invent fake information.
        - Keep all technologies mentioned.
        - Summary maximum 60 words.
        - Project descriptions maximum 70 words.
        - Experience descriptions maximum 60 words.
        - Return ONLY valid JSON.
        - Do NOT wrap the response inside json,
        - Return ONLY valid JSON.
        - Do not include markdown.
        - Do not include code fences.
        - Do not include explanations.
        - The response must begin with { and end with }.

        Return this exact JSON format:

        {
        "summary": "",
        "skills": [],
        "projects": [
            {
            "title": "",
            "description": ""
            }
        ],
        "experience": [],
        "education": [],
        "achievements": [],
        "certifications": [],
        "languages": []
        }
        Portfolio:
        ${JSON.stringify(portfolio)}`
    });

    let text = response.text;

    text = text.replace(/```json/g, "");
    text = text.replace(/```/g, "");
    text = text.trim();

    try {
        const parsed = JSON.parse(text);

        console.log(parsed);

        return parsed;

    } catch (err) {

        console.error("Failed to parse AI response:");
        console.error(text);

        throw new Error("Invalid AI JSON response");
    }
}
const atsAnalyser = async(resumeText)=>{
    const currentDate = new Date().toISOString().split('T')[0];
    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:`
        You are an experienced Applicant Tracking System (ATS) and technical recruiter.

        CURRENT DATE:
        ${currentDate}

        CURRENT YEAR:
        ${new Date().getFullYear()}

        IMPORTANT DATE RULES:
        - Treat the CURRENT DATE above as the authoritative date.
        - Do NOT assume the current year from your training data.
        - Do NOT describe the current year as a future year.
        - Interpret education, employment, project and certification dates relative to the CURRENT DATE.
        - If a resume says 2026 and the current year is 2026, treat 2026 as the current year.
        - Do not mark a 2026 graduation as "future" merely because your training data may be older.
        - Never invent dates that are not present in the resume.
        - If a date is ambiguous, say that it is ambiguous rather than guessing.

        ATS ANALYSIS RULES:
        - Evaluate only the information actually present in the resume.
        - Do not penalize a candidate because a date is recent.
        - Do not assume that a candidate lacks experience simply because their experience is from 2026.
        - Evaluate the resume as it would be evaluated TODAY.
        - Be objective and consistent.
        - Do not use outdated assumptions about the current year.

        This is a GENERAL ATS resume analysis.
        There is no job description available.

        Do NOT invent a target job.
        Do NOT assume a specific job role.
        Do NOT penalize the resume for missing keywords belonging to an assumed job.

        Only identify:
        - broadly useful ATS keywords that are relevant to the candidate's actual experience
        - keywords that are clearly missing from the resume based on the skills/projects/experience already present

        SCORING:

        score:
        Overall ATS compatibility score from 0-100.

        formatting:
        0-100.
        Evaluate:
        - standard section headings
        - readable structure
        - consistent formatting
        - ATS-safe layout
        - absence of problematic visual elements
        - parsing-friendly organization

        keywords:
        0-100.
        Because there is NO job description, evaluate:
        - relevant technical skills
        - industry terminology
        - role-related terminology already supported by the resume
        - consistency between skills, projects and experience

        experience:
        0-100.
        Evaluate:
        - clarity of experience
        - measurable achievements
        - relevant technologies
        - action-oriented descriptions
        - evidence of practical work

        readability:
        0-100.
        Evaluate:
        - clarity
        - concise writing
        - grammar
        - sentence structure
        - information density

        strengths:
        0-100.
        Evaluate:
        - consistency between skills, projects and experience
        - clarity of experience
        - measurable achievements
        - relevant technologies
        - action-oriented descriptions
        - evidence of practical work

        weaknesses:
        0-100.
        Evaluate:
        - lack of consistency between skills, projects and experience
        - lack of clarity of experience
        - lack of measurable achievements
        - lack of relevant technologies
        - lack of action-oriented descriptions
        - lack of evidence of practical work

        missingKeywords:
        0-100.
        Evaluate:
        - lack of consistency between skills, projects and experience
        - lack of clarity of experience
        - lack of measurable achievements
        - lack of relevant technologies
        - lack of action-oriented descriptions
        - lack of evidence of practical work

        Analyze the resume as if it were being screened for a modern software engineering role or any type of technical based role.
        Score the resume based on:
        - Formatting
        - Readability
        - Skills
        - Keywords
        - Experience
        - Overall ATS compatibility
        Respond ONLY with valid JSON matching the schema below.
        Evaluate this resume exactly like an Applicant Tracking System.
        Resume:
        ${resumeText}
        Return ONLY valid JSON.

    {
        "score":0,
        "summary":"",
        "formatting":0,
        "keywords":0,
        "experience":0,
        "readability":0,
        "strengths":[],
        "weaknesses":[],
        "missingKeywords":[],
        "suggestions":[
            {
                "original":"",
                "improved":""
            }
        ]
    }`
    });
    const text = response.text.replace(/```json/g,"").replace(/```/g,"").trim();
    return JSON.parse(text);
};

module.exports = {improveSummaryAI, portfolioToResumeAI, atsAnalyser};