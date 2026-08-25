require("dotenv").config()// jab bhi hum .env file create krenge tab ham jo bhi variables create krenge vo ham access kr payenge express server ke ander

const app = require("./src/app")
const connectToDB = require("./src/config/database")


connectToDB()


app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
}) // APP ko listen krenge ham 3000 port pr and ik callback func use krnge 