require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const portfolioRoutes = require("./routes/portfolioRoutes");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes")
const aiRoutes = require("./routes/aiRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth",authRoutes);
app.use("/api/portfolio",portfolioRoutes);  
app.use("/api/resume",resumeRoutes)
app.use("/api/ai",aiRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/chats", chatRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");

    app.listen(process.env.PORT,()=>{
        console.log("Server running");
    });

})
.catch(err=>console.log(err));

