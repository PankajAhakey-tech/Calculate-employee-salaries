import {Request,Response } from "express";

import Attendance from "../models/attendance.model";

export const markAttendance = async (req:Request,res:Response)=>{
    try {
        const {employeeId ,date ,hourWorked} = req.body;

        const record = await Attendance.findOneAndUpdate(
            {employeeId:employeeId,date},
            {hourWorked,present:true},
            {upsert:true,new:true}
        )
        res.status(200).json(record)

    } catch (error) {
        res.status(500).json({message: error})
        
    }
}