const mongoose = require("mongoose")

// yeh model banega black list token ka, taki jab user logout kare to uska token ko blacklist me add kr de taki wo dobara use na kr skein.
const blackListTokenSchema = new mongoose.Schema({
    token:{
        type: String,
        required: [true, "token is required to be added in blacklist"]
    }
},{
    timestamps :true // yeh timestamps ka option isliye use kiya taki jab bhi koi token blacklist me add ho to uska time bhi record ho jaye, taki hame pata chal sake ki kab wo token blacklist me add hua tha.
}) 


const tokenBlackListModel = mongoose.model("blackListToken", blackListTokenSchema)


module.exports = tokenBlackListModel