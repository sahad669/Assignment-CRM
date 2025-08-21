import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const getAllUsers = async(req,res)=>{
    const users = await userModel.find()
    res.json(users)
}

export const addUser = async (req, res) => {
    const { username, password } = req.body
    if (!username  || !password) {
        return res.json('some fields are empty')
    }

    const userWithUsername = await userModel.findOne({ username })
    if (userWithUsername) {
        return res.json({ message: "username alredy exist" })
    }
    

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({
        username, password: hashedPassword
    })

    res.json({ message: "user created successfully",newUser})

}


export const loginUser = async(req,res)=>{
   const {username,password} = req.body
   const user = await userModel.findOne({username})

   if(!user){
    return res.json({message:"you are not registerd"})
   }

   const verified = await bcrypt.compare(password,user.password)

   if(!verified){
    return res.json({message:"invalid password"})
   }

   const token = jwt.sign({userId:user._id,role:user.role},process.env.JWT_SECRET)
   res.json({message:'loged in successfully',token})
}