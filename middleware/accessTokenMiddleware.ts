import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";


export const accessTokenMiddleware = (req:Request,res:Response,next:NextFunction)=>{
    const token = req.cookies.accesToken
    const decode = jwt.verify(token, process.env.SECRET_JWT_KEY as jwt.Secret);

    
    if (typeof decode === "object" && decode !== null && "id" in decode) {
        req.user = decode as { id: number; email?: string; role?: string };
    } else {
        req.user = undefined;
    }

    
    
    next()
} 