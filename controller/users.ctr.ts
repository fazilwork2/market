import { NextFunction, Request, Response } from "express";
import { users } from "../model/user.model";


export const get_all_users = async (req:Request,res:Response,next:NextFunction) => {
    try {
        const users_list = await users.findAll()

        
        res.status(200).json({
            users_list,
            message:"all good finded"
        })
    } catch (error:any) {
    next(error)
    }
}

export const get_one_user = async (req:Request,res:Response,next:NextFunction) => {
    try {
        const {id} = req.params 
        const users_list = await users.findAll({where:{id:id}})
        res.status(200).json({
            users_list,
            message:"all good finded"
        })
    } catch (error:any) {
    next(error)
    }
}
