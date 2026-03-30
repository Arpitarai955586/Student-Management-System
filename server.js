const express=require('express')
const ConnectDB=require('./config/db')
const dotenv=require('dotenv')
const studentRoute=require('./routes/studentRoute')
const userRoute=require('./routes/userRoute')
const app=express()
dotenv.config()

// middleware
app.use(express.json())

//connect DB

ConnectDB();


//routes
app.use('/api/students',studentRoute)
app.use('/api/user', userRoute)

const PORT=8000
app.listen(PORT,()=>{
    console.log(`server running on the port ${PORT}`)
})