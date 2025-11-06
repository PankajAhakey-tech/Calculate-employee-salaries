import { Schema,model , Document } from "mongoose";

export interface IUser extends Document{
    name:string;
    email:string;
    password:string;
    role: 'employee' | 'hr' | 'admin'
    employeeId?:string
}

const UserSchema =new Schema<IUser>({
    name:{type:String,required:true},
    email:{type:String,unique:true},
    password:{type:String,unique:true},
    role:{type:String,unique:true},
    employeeId:{type: Schema.Types.ObjectId,ref:'Employee'}
},{timestamps: true}
);


export default model("user",UserSchema);

