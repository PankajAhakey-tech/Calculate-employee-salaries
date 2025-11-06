import { Request, Response } from "express";
import Employee from "../models/employeeModel";
import Attendance from "../models/attendance.model";
import Payroll from "../models/payroll.model";
import { smallCalculate } from "../utils/salaryCal";

export const calculateSalary = async (req: Request, res: Response) => {
    try {
        const { employeeId, month } = req.body;
        const emp = await Employee.findById(employeeId);
        if (!emp) return res.status(404).json({ message: 'Employee not found' })
        const start = new Date(`${month}-01`)
        const end = new Date(start)
        end.setMonth(end.getMonth() + 1);

        const attendance = await Attendance.find({
            employeeId: employeeId,
            date: { $gte: start, $lt: end }
        })

        const result = smallCalculate(emp, attendance);
        const payroll = await Payroll.findOneAndUpdate(
            { employeeId: employeeId, month },
            { ...result },
            { upsert: true, new: true }
        )
        res.json(payroll)
    } catch (error) {
        res.status(500).json({ message: error })

    }
}

export const getSalary = async (req: Request, res: Response) => {
    try {
        console.log(req.params.employeeId);
        
        const month = req.query.month;
        const payroll = await Payroll.findOne({ employeeId: req.params.employeeId, month })
        if (!payroll) return res.status(404).json({ message: ' not found' })
        res.json(payroll)
    } catch (error) {
        res.status(500).json({ message: error })

    }
}