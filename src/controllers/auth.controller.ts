import { Request, Response } from "express";
import User, { IUser } from "../models/userModel";
import bcrypt from "bcryptjs"
import jwt, { Secret } from "jsonwebtoken"

export const login = async (req: Request, res: Response): Promise<any> => {
    try {
        const { email, password } = req.body
        const user: IUser | null = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ message: "Invalid email or password" })
        }
        const token = jwt.sign({
            id: user._id,
            role: user.role,
            email: user.email,
        },
            "abce12345",
            {
                expiresIn: "7d"
            })

        return res.json({
            message: "login sucessfully",
            token,
            user: {
                id: user._id,
                role: user.role,
                email: user.email,
            }
        })


    } catch (error) {
        console.error(error);

        return res.status(500).json({ message: "server error", error: error })

    }

}