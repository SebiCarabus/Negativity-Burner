import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import { fileURLToPath } from "url";
const __dirname=dirname(fileURLToPath(import.meta.url));

const app=express();
const port=3000;
app.use(express.static(__dirname+"/public"));


app.get("/",(req,res)=>{
    res.render(__dirname+"/views/index.ejs");
});
app.get("/burn",(req,res)=>{
    res.render(__dirname+"/views/burn.ejs");
});
app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
});