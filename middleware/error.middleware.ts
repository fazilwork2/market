import { NextFunction, Request, Response } from "express";
import {customError} from "../error/custom.error";

export const erormidleware = (err:Error,req:Request,res:Response,next:NextFunction)=>{
    if (err instanceof customError) {
        return res.status(err.status).json({message:err.message,errors:err.errors})
    }

    return res.status(500).json({message:"internal server error"})
}