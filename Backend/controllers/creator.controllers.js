const { cookie } = require('express-validator');
const userModel = require('../models/user.model');
const userServices = require('../services/user.services');
const { validationResult } = require("express-validator");
const blackListTokenModel = require('../models/blackListToken.model');

module.exports.registerCreator = async (req,res,next)=>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {name , email ,password} = req.body;
    const hashPasword = await userModel.hashPasword(password);

    const user = await userServices.createUser({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password:hashPasword
    });
    const token = user.genarateAuthToken();
    res.status(201).json({token,user});
}

module.exports.creatorLogin = async (req,res,next)=>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(401).json({errors:errors.array()});
    }

    const { email , password } = req.body;
    const user = await userModel.findOne({email}).select('+password');

    if(!user) return res.status(401).json({message:"Incorrect email or password"});

    const isMatch = await user.compareHashPassword(password);

    if(!isMatch) return res.status(401).json({message:"Incorrect email or password"});

    const token = user.genarateAuthToken();
    
//  sending user here will result in sending user details including the password 
    res.status(200).json({token,user});
}

module.exports.userProfile = (req,res,next)=>{
    res.status(200).json(req.user);
}

module.exports.logoutUser = async (req,res,next) => {
    try{
        const token = req.cookies.token || req.headers.authorization.split(" ")[1];
        
        res.clearCookie("token");
        
        const exists = await blackListTokenModel.findOne({token});
        if(!exists){
            await blackListTokenModel.create({token});
        }
        
        res.status(200).json({message: "Logged out"});
    }
    catch (err){
        next(err);
    }

}