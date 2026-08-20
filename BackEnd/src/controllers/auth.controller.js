const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlackListModel = require("../models/backlist.model")



/**
 * @name registerUserController
 * @description regsiter a new user , expects username, email, password
 *  @access Public
 */

async function registerUserController(req, res){

    const {username, email, password} = req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    // if user already exists
    const isUserAlreadyExists = await userModel.findOne({
        $or: [ {username}, {email}]
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "User already exists"
        })
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, 
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    // setting tokens into cookies
    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name loginUserController
 * @description login a user , expects email, password
 *  @access Public
 */

async function loginUserController(req, res){

    const {email, password} = req.body
    const user = await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message: "User not found"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    res.cookie("token", token)
    res.status(200).json({
        message: "user logged in successfully",
        user: {
            id : user._id,
            username : user.username,
            email : user.email
        }
    })
}

/**
 * @name logoutUserController
 * @description logout a user , expects token in cookies
 *  @access Public
 */

async function logoutUserController(req, res){
    const token = req.cookies.token
    if(token){
        await tokenBlackListModel.create({token})
    }

    res.clearCookie("token")
    res.status(200).json({
        message: "User logged out successfully"
    })
}
/**
 *@name getMeController 
 *@description get the logged in user details.
 *@access Private
 */

async function getMeController(req, res){

    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}