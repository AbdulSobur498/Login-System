import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import { User } from '../models/userSchema';
import jwt from 'jsonwebtoken';
require('dotenv').config();

// -- Register User --
export const registerUser = async (req:Request, res:Response) => {

    try {
        const { firstName, lastName, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });

        const saveUser = await newUser.save();

        res.status(200).json({ newUser: {
            firstName,
            lastName,
            email
        }});

    } catch (err) {
        console.error(err);
    }

}

// -- LogIn User --
export const logInUser = async (req: Request, res:Response) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).send("Invalid Credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).send("Invalid Credentials");
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" } );

    return res.status(200).json({
        token
    });

}

//     --  Access Protected Route --
export const userProfile = async (req: Request, res: Response) => {

            const { email } = req.body;

            const user = await User.findOne({ email });

        res.status(201).json({
            FirstName: user.firstName,
            LastName: user.lastName,
            Email: user.email
        });

}