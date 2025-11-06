import { Response,NextFunction} from "express";
import jwt, {JwtPayload} from "jsonwebtoken"
import { AuthRequest } from "./auth";

export const autorizeRoles = (...allowedRoles : string[])=>{
 return (req:AuthRequest,res:Response , next:NextFunction)=>{
    if (!req.user){
        return res.status(401).json({message:"Unauthorized"})
    }

    const userRole =(req.user as any).role;
    if(!allowedRoles.includes(userRole)){
            return res.status(401).json({message:"Access Denied"})

    }

    next()
 }
}