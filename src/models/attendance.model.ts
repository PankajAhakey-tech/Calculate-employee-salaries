import { Schema,model , Document } from "mongoose";

export interface IAttendance extends Document { 
    employeeId?:string
    date:Date;
    present:boolean;
    hourWorked:number;
}
const AttendanceSchema = new Schema<IAttendance>({
   employeeId:{type: Schema.Types.ObjectId,ref:'Employee'},
   date:{type:Date,required:true},
   present:{type:Boolean,default:true},
   hourWorked:{type:Number,default:0}

},{timestamps: true});

export default model<IAttendance >("Attendance", AttendanceSchema);
