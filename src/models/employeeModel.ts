import { Schema,model , Document } from "mongoose";

export interface IEmployee extends Document { 
    firstName:string;
    lastName:string;
    email:string;
    role:string;
    basicSalary:number;
    hra:number;
    allowances:number;
    otherDeductions:number;
    workingDaysPerMonth:number;
}
const EmployeeSchema = new Schema<IEmployee>({
    firstName:{type:String,required:true},
    lastName:{type:String,required:true},
    email:{type:String,required:true},
    role:{type:String,required:true},
    basicSalary:{type:Number,required:true},
    hra :{type:Number,default:0},
    allowances :{type:Number,default:0},
    otherDeductions :{type:Number,default:0},
    workingDaysPerMonth :{type:Number,default:24}
},{timestamps: true});

export default model<IEmployee>("Employee", EmployeeSchema);
