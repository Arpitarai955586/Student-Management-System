const User=require("../models/user")
const bcrypt=require("bcryptjs")
const jwt=require('jsonwebtoken')

exports.register=async(req,res)=>{
    const {name,email,password,role}=req.body
    const hashPassword =await bcrypt.hash(password,10)
    try{
        const user=await User.create({name,email,password:hashPassword,role})
        
        res.status(200).json({message:"Register successfully",data:user})
    }
    catch(err){
         res.status(404).json({error:err.message}) 
    }
}
// login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
           process.env.JWT_SECRET
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (err) {
        return res.status(500).json({ message: "Server error" });
    }
};