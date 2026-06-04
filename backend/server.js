
const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.get('/projects',(req,res)=>{
 res.json([{title:'Portfolio',description:'Full Stack Project'}]);
});
app.listen(5000);
