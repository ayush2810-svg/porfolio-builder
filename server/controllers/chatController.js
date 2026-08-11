const { chatAI } = require("../services/chatService");

exports.chatWithAI = async(req, res) => {
    try {
        const { message, context, data } = req.body;

        if(!message){
            return res.status(401).json({message:"message is required"});
        }

        let resume = null;
        let portfolio = null;

        if(context === "resume"){
            resume = data;
        }

        if(context === "portfolio"){
            portfolio = data;
        }

        const reply = await chatAI(message, resume, portfolio);

        res.json({reply});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}