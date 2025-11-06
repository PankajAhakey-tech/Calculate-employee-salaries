import { Request, response, Response ,NextFunction} from "express";
import jwt, {JwtPayload} from "jsonwebtoken"


export interface Decodeduser{
    id:string
    email:string
    role:string
}
export interface AuthRequest extends Request{
    user?: Decodeduser
}


export const verifyToken = async (req: AuthRequest, res: Response,next:NextFunction)=>{
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader){
            return res.status(401).json({message:"No Token Prioved"})
        }
        const token = authHeader.split(" ")[1];
        
        // if (!token){
        //     return res.status(401).json({message:"No Token Prioved"})
        // }


        const secret ="abce12345"
        const decoded= jwt.verify(token,secret) as Decodeduser
        
        req.user = decoded
        next()

    } catch (error) {
        return res.status(401).json({message:"Invalid Token or expired token "})
    }
}
