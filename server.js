require("dotenv").config()
const express=require('express')
const ejs=require('ejs')
const path=require('path')
const app=express()
const DbConnection=require('./src/config/dbcon')

DbConnection()
 app.set('view engine','ejs')
 app.set('views','views')
 app.use(express.json())
app.use(express.static('public'))
app.use(express.static(path.join(__dirname,'public')))
const studentRoute=require('./src/router/student.route')
app.use('/api',studentRoute)


const Port=process.env.PORT


app.listen(Port,()=>{
    console.log(`server is running`)
})