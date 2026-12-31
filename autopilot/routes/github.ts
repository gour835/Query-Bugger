import  { Router, type Request, type Response } from "express";
import { db } from "../src/prisma/db";

const Githubrouter = Router();

Githubrouter.post('/ci-errors', async(req: Request, res: Response)=>{
    try {
        console.log(req.body);
        await db.orm.public.User.create({
            email: '',
            username: ''
        })
    } catch (error) {
        const message = error instanceof Error? error.message: 'something went wrong';
        console.log(message);
        return res.status(404).json({message});
    }

})

export default Githubrouter;