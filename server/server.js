const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const portfolioRoutes = require("./routes/portfolioRoutes");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes")
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth",authRoutes);
app.use("/api/portfolio",portfolioRoutes);  
app.use("/api/resume",resumeRoutes)
app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");

    app.listen(process.env.PORT,()=>{
        console.log("Server running");
    });

})
.catch(err=>console.log(err));

