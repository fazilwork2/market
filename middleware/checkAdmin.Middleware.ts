import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";


export const checkAdminMiddleware = (req:Request,res:Response,next:NextFunction)=>{
        const token = req.cookies.accesToken
        const user = jwt.verify(token, process.env.SECRET_JWT_KEY as jwt.Secret);
        
    
    

    if (!user || typeof user === "string") {
        res.status(404).json({message:"user not found bade request"})
        return "user not found"
    }
    
    if (user.role !== "admin") {
        res.status(404).json({message:"you are note admin"})
        return "you are note admin"
    }

    

    
    next()
} 