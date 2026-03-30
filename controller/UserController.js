const User=require("../models/user")
const bcrypt=require("bcryptjs")
const jwt=require('jsonwebtoken')

exports.register=async(req,res)=>{
    const {name,email,password}=req.body
    const hashPassword =await bcrypt.hash(password,10)
    try{
        const user=await User.create({name,email,password:hashPassword})
        
        res.status(200).json({message:"Register successfully",data:user})
    }
    catch(err){
         res.status(404).json({error:err.message}) 
    }
}
// login
exports.login=async(req,res)=>{
    const {email,password}=req.body

    try{
        const user=await User.findOne({email})
        if(!user){
            res.status(404).json({message:"Invalid creditial"})
        }
         const isMatch= await bcrypt.compare(password,user.password)
        if(!isMatch) return res.status(202).json({message:"worng password"})

        const token = jwt.sign( { id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' } )
        res.status(200).json({message: "login successful", token})
    }
    catch(err){
        res.status(404).json({error:err.message})
    }
}