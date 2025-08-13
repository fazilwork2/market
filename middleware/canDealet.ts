import { NextFunction, Request, Response } from "express";
import { prodects } from "../model/products.model";


export const checkAwthorMiddleware = async (req:Request,res:Response,next:NextFunction)=>{
    
    const user = req.user
        
    const {id}  = req.params      

    const product = await prodects.findAll({where:{id}})
    
    
    
    if (!product || product == null) {
        return res.status(400).json({message:"products is not exist"})
    }
    
    
    if (user?.id !== product[0].createdBy || user.role !== "admin" ) {
        return res.status(400).json({message:"you are note creater this product"})
    }


    
    next()
} 