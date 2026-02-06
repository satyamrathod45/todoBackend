import express, { Router } from 'express'
import dotenv from 'dotenv'
import router from './routes/task.routes.js'
import connecDb from './DB/db.js'
dotenv.config()


//APp
const app = express()
//Database connection
connecDb()

//middlewares
app.use(express.json())

//Routes
app.use('/' , router)
app.listen(process.env.PORT || 3000, () => {
    console.log(3000);
})