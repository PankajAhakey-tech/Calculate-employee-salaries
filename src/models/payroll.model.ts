import { Schema, model, Document } from "mongoose";

export interface IPayroll extends Document {
    employeeId?: string
    month: string;
    grossSalary: number;
    totalDaysWorked: number;
    fullDays: number;
    halfDays: number;
    tax: number;
    netSalary: number;
    pf: number;
    otherDeductions: number;
    distributed: boolean;
    distributedAt?: Date;
}

const PayrollSchema = new Schema<IPayroll>({
    employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
    month: { type: String,required:true },
    grossSalary:Number,
     totalDaysWorked: Number,
    fullDays: Number,
    halfDays: Number,
    tax: Number,
    netSalary: Number,
    pf: Number,
    distributed:{tyepe:Boolean},
    distributedAt: Date
},{timestamps: true});

export default model<IPayroll>('Payroll', PayrollSchema);

