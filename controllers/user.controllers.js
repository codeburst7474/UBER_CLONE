 const userModel=require('../models/user.model');
 const userService=require('../services/user.service');
 const { validationResult } = require('express-validator');






 module.exports.registeruser=async(req,res)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    const { fullname, email, password } = req.body;
    const { firstname, lastname } = fullname;


    const isUserAlready=await userModel.findOne({email});
    if(isUserAlready){
        return res.status(400).json({error:'user already exists'});
    }

    const hashedPassword= await userModel.hashPassword(password);


    const user= await userService.createUser({
        firstname,
        lastname,
        email,
        password:hashedPassword
    });


    const token=user.generateToken();
     res.status(201).json({
        token,user
     });





 }


 module.exports.loginuser=async(req,res)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }

    const {email,password}=req.body;
    const user=await userModel.findOne({email}).select("+password");
    if(!user){
        return res.status(401).json({error:'user not found'});
    }
    const isPasswordValid=await user.comparePassword(password);
    if(!isPasswordValid){
        return res.status(401).json({error:'invalid password'});
    }
    const token=user.generateToken();
    res.status(200).json({token,user});


 }
