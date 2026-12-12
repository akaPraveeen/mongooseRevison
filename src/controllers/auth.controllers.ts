import { Request,Response } from "express";
import { User } from "../models/User.models";
import bcrypt from "bcryptjs";
import { sign } from "node:crypto";

export const signup = async (req:Request,res:Response)=>{
    try {
        // Getting data from body
        const {username,email,password} = req.body;

        // cheking if the variable is emply or not 
        if(!username || !email || !password){
            return res.status(400).json({
                message:"All feilds are required"
            });
        };
        // checking is the userexist
        const userExist = await User.findOne(username);

        if(userExist){
            return res.status(400).json({
                message:"user already exist"
            });
        }
        // hashing Password
        const hashedPassword = await bcrypt.hash(password,10);
        // creating user in mongoodb
        const newUser = await User.create({
            username:username.trim(),
            email:email.trim().toLowerCase(),
            password:hashedPassword
        });
        // sending respose back to client
        return res.send(201).json({
            message:"User registred sucessfully",
            user:{
                id:newUser._id,
                name:newUser.username,
                email:newUser.email,
            }
        });
    } catch (error) {
        console.error("Signup error:",error);
        res.status(500).json({
            message:"Internal server error"
        });
    }
}

// signin 

export const signin = async (req: Request, res: Response) => {
    try {
        // Get data from body
        const { identifier, password } = req.body;

        // Validate fields
        if (!identifier || !password) {
            return res.status(400).json({
                message: "Username/email and password are required"
            });
        }

        // Find user by username or email
        const user = await User.findOne({
            $or: [
                { username: identifier.trim() },
                { email: identifier.trim().toLowerCase() }
            ]
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid username/email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid username/email or password"
            });
        }

        // Send response
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Signin error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

