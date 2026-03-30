const express=require('express')
const ConnectDB=require('./config/db')
const studentRoute=require('./routes/studentRoute')
const app=express()

// middleware
app.use(express.json())

//connect DB
ConnectDB();


//routes
app.use('/api/students',studentRoute)

const PORT=8000
app.listen(PORT,()=>{
    console.log(`server running on the port ${PORT}`)
})