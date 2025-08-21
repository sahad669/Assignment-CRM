import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import userRouter from './routes/userRouter.js'
import customerRouter from './routes/customerRouter.js'
import caseRouter from './routes/caseRouter.js'


const app = express()
dotenv.config()
app.use(express.json())
app.use('/users',userRouter)
app.use('/customers',customerRouter)
app.use('/cases',caseRouter)





mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("connected to database")
})

app.listen(3000,()=>{
    console.log("server started")
})