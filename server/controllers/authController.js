const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerUser = async (req,res)=>{

    try {
        const {name,email,password} = req.body ;

        if(!name || !email || !password){
            return res.status(400).json({
                message :"please fill all fields"
            });
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message:"email already registered"
            })
        } 

        const hashedPassword =  await bcrypt.hash(password,10);

        const newUser = await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({
            message:"registration successfull",
            user:{
                id:newUser._id,
                name:newUser.name,
                email:newUser.email

            }
        });
    } catch (error) {
        res.status(500).json({
            message:"registration failed",
            error:error.message
        })
    }
}



const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        // 2. Find user in MongoDB
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // 3. Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        
const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
);


        // 4. Successful login
      
return res.status(200).json({
  message: "Login successful!",
  token,
  user: {
    id: user._id,
    name: user.name,
    email: user.email
  }
});


    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};




module.exports ={registerUser , loginUser}