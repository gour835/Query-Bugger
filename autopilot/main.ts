import express, { type Express, type Request, type Response } from "express";

const app : Express = express();

app.get('/',(req: Request, res: Response)=> {
    return res.status(200).json({message: 'hello user'})
});

app.listen(8080, ()=>{
    console.log('server running on port 8080');
    console.log('http://localhost:8080');
})
