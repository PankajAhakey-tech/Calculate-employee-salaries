import { Request, Response } from "express";
import Payroll from "../models/payroll.model";

export const distributedPayroll =async (req: Request, res: Response)=>{
    try {
        const {month} = req.body;
        const updated = await Payroll.updateMany(
            {month},
            {distributed:true,distributedAt:new Date()})
         res.json({message:'Payrol Updated',updated:updated.modifiedCount})   
        
    } catch (error) {
        res.status(500).json({message: error})
        
    }
}

export const payrollHistory = async (req: Request, res: Response)=>{
    try {
        const month = req.query.month;
        const list = await Payroll.find({month})
        res.json(list)
    } catch (error) {
               res.status(500).json({message: error})
 
    }
}