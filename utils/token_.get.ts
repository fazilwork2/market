import jwt from "jsonwebtoken";


export const acces_token_gen = (payload:object):string|void => {
    return jwt.sign(payload,process.env.SECRET_JWT_KEY as string,{expiresIn:"15m"})
} 


export const refresh_token_gen = (payload:object):string|void => {
    return jwt.sign(payload,process.env.REFRESH_SECRET_JWT_KEY as string,{expiresIn:"7d"})
} 