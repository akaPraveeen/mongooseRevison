import mongoose, { model, Schema } from "mongoose";

export interface IUser extends Document{
    username:string;
    email:string;
    password:string;
    timestamp:Date;
}

const userSchema = new Schema<IUser>({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
},{
    timestamps:true
});


export const User = model<IUser>("User",userSchema);