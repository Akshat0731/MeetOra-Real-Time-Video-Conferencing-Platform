import httpStatus from "http-status";
import {User} from "../models/userModel.js"
import bcrypt,{hash} from "bcrypt";
import crypto from "crypto";
const register = async(req,res)=>{
    let {name,username,password} = req.body;
    try{
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message:"user already exists"});
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user = new User({name:name,username:username,password:hashPassword});
        await user.save();
        res.status(httpStatus.CREATED).json({message:"user registered"});
    }catch(e){
        res.json({message:"something went wrong"});
    }
}

const login = async(req,res)=>{
    let {username,password} = req.body;
    if(!username || !password){
        return res.status(400).json({message:"please provide"})
    }
    try{
        const user = await User.findOne({username});
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message:"User Not Found"});
        }
        if(await bcrypt.compare(password,user.password)){
            let token = crypto.randomBytes(20).toString("hex");

            user.token = token;
            await user.save();

            return res.status(httpStatus.OK).json({token:token})
        }
    } catch(e){
        res.json({message:"something went wrong"});
    }
}

export {login,register};