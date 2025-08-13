import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";


export const checkverifyMiddleware = (req:Request,res:Response,next:NextFunction)=>{
    const token = req.cookies.accesToken
    const user = jwt.verify(token, process.env.SECRET_JWT_KEY as jwt.Secret);
    

    console.log(req.params);
    
    
    

    if (!user || typeof user === "string") {
        res.status(404).json({message:"user not found bade request"})
        return "user not found"
    }
    
    if (user.isVerfied !== true) {
        res.status(404).json({message:"you are note verify"})
        return "you are note verify"
    }

    next()
} 