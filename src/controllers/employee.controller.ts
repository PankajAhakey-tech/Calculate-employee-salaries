import {Request,Response } from "express";
import Employee from "../models/employeeModel";
import User from "../models/userModel";
import bcrypt from "bcryptjs"


export const createEmployee = async(req: Request , res: Response)=>{
    try {
       
        const {email,password,role,...employeeData} = req.body
        let name = req.body.firstName + req.body.lastName
        
        const hashedPassword = await bcrypt.hash(password,10)
    
        const emp = await Employee.create({
            password,
            role,
            email,
            ...employeeData
        })

        const user = await User.create({
            employeeId:emp._id,
            name,
            email,
            role,
            password:hashedPassword
        })
        
        res.status(200).json({emp,user})
    } catch (error) {
        res.status(500).json({message: error})
    }
}
export const getEmployee = async (req:Request,res:Response)=>{
    try {
        const emp = await Employee.findById(req.params.id)
        res.status(200).json(emp)

    } catch (error) {
        res.status(500).json({message: error})
        
    }
}

export const getAllEmploye = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.find();

    return res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: (error as Error).message,
    });
  }
};

