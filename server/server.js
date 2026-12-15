const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.use("/api/auth", authRoutes);

app.get("/",(req,res)=>{
    res.send("LearnHub backend is running!")
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`server is now listening to the port${PORT}`);
    
})



