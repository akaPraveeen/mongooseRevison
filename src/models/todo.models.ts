import mongoose, { Date, mongo, Schema } from "mongoose";

export interface ITodo extends Document{
    tittle:string;
    desc:string;
    priority:string;
    status:string;
    duedate:Date;
    userId:Schema.Types.ObjectId;
    timestamp:Date;
}

const todoSchema = new Schema<ITodo>({
    tittle:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true
    },
    priority:{
        type:String,
        enum:["LOW","MEDIUM","HIGH"],
        default:"MEDIUM"
    },
    status:{
        type:String,
        enum:["PENDING","COMPLETED"],
        default:"PENDING"
    },
    duedate:{
        type:Date
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamps:true
})

