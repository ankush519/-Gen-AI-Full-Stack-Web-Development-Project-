const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")


const app = express() // server ko initiate krna, server ka ik instance create krna.


app.use(express.json()) // middlewares or api's or routes etc sabhi ko use krna
app.use(cookieParser()) // cookie parser middleware ko use krna, taki ham cookies ko access kr skein

app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))


/* require all the routes here */
const authRouter = require('./routes/auth.routes')

const interviewRouter = require('./routes/interview.routes')
app.use("/api/interview", interviewRouter)


/*using all the routers  here */
app.use("/api/auth", authRouter) // agr apko auth related jitni bhi api's hone wali ha and apko usko accesss krna ha apko usko access krna hoga prefix("/api/auth") lagake..


module.exports = app