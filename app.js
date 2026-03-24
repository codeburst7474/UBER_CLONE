const express= require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const connectdb=require('./db/db');
const userroutes=require('./routes/user.routes');


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));



connectdb();


app.use('/users',userroutes);

app.get('/',(req,res)=>{
    res.send('hello world');
    
    
    
})

module.exports=app;
