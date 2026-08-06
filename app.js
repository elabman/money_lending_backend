const express = require('express');
const app = express();
const PORT = 5000;
app.use(express.json());
/**
 * Intro
 */
app.get('/',(req,res)=>{
    res.json({message:"Welcome to money ledning APIs"})
})
/**
 * For getting users
 */
app.get('/users',(req,res)=>{
    res.json({message: "My first Node app"});
})
/**
 * For registering customer
 */
app.post('/customer',(req,res)=>{
    const {fullName,phone,email,nid,dob,physicalAddress} = req.body;
    res.status(200).json({message:"Data successfully saved", data:{fullName:fullName,phone:phone,email:email}});
    //res.status(401).json({message:"An error occured"});
})

app.get('/customers',(req,res)=>{

})

app.listen(PORT,()=>{
    console.log(`app running on port ${PORT}`)
});