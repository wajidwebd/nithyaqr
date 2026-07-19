const express = require('express');
const app = express();
const path = require('path');
const qrcode = require('qrcode')

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.render('index')
})

app.post('/ab',(req,res)=>{
    const browserdata = req.body.textareadaata;
    qrcode.toDataURL(browserdata,(err,data)=>{
        res.render('generater',{"passing":data})
    })
})

app.listen(10000)