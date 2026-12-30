import  { Router, type Request, type Response } from "express";

const Githubrouter = Router();

Githubrouter.post('/ci-errors', (req: Request, res: Response)=>{
    console.log(req.body);
    return res.status(200).json({message: 'request received successfully'});
})

export default Githubrouter;