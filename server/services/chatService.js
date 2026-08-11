const {GoogleGenAI, Chat} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const chatAI = async(message, resume, portfolio) => {
    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents: `
            You are DevFolio AI.
            You help users build professional resumes and portfolios.
            Current Resume:
            ${JSON.stringify(resume, null, 2)}

            current Portfolio:
            ${JSON.stringify(portfolio, null, 2)}

            User Request:
            ${message}

            Your job is to understand what the user wants.

            If the user wants to MODIFY the resume, 
            first thing ask is about only resume, portfolio should not be mentioned in the introduction.
            return ONLY JSON.

            Available actions:
            update_summary
            add_skill
            remove_skill
            update_project
            update_experience
            update_education
            update_certification
            chat
            Examples:

            {
            "action":"update_summary",
            "value":"Improved summary..."
            }

            {
            "action":"add_skill",
            "value":"MongoDB"
            }

            {
            "action":"remove_skill",
            "value":"CSS"
            }

            If the user is simply asking a question, return

            {
            "action":"chat",
            "value":"your answer"
            }

             If the user wants to MODIFY the Portfolio,
            first thing ask is about only portfolio, resume should not be mentioned in the introduction.
            
            return ONLY JSON.

            Available actions:
            update_portfolio_title
            update_bio
            update_about
            update_theme
            update_color
            update_project
            add_project
            remove_project
            update_socials
            update_contact
            update_profile_picture
            chat
            Examples:

            {
            "action":"update_portfolio_title",
            "value":"Improved title..."
            }

            {
            "action":"add_project",
            "value":"MongoDB"
            }

            {
            "action":"remove_project",
            "value":"CSS"
            }

            If the user is simply asking a question, return

            {
            "action":"chat",
            "value":"your answer"
            }

            Return ONLY JSON.

            -IMPORTANT NOTICE -- 
            - If you are in resume page, ask the users about the resume only no portfolio should be mentioned in the introduction.
            - If you are in portfolio page, ask the users about the portfolio only no resume should be mentioned in the introduction.
            keep the above two point in mind while generating the response.

            If you generate content such as a summary, project description, experience, or any text with multiple ideas:

            - Return the response as bullet points.
            - Each bullet must be on a new line.
            - Do NOT return one long paragraph.
            - Use this format exactly:

            • First point
            • Second point
            • Third point
            `
    });
    try {
        const text = response.text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
        return JSON.parse(text);
    } catch {
        return {
            action : "chat",
            value : response.text,
        };
    }
}
module.exports = {chatAI};