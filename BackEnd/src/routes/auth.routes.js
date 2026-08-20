// 1st way of writing..
// const express = require('express')
// const authRouter = express.Router()

// 2nd way of writing..
const {Router} = require('express')
const authRouter = Router()

const authController = require('../controllers/auth.controller')

const authMiddleware = require('../middlewares/auth.middleware')



/* the following comments are called 'jsdoc comments string'*/
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController)


/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */
authRouter.post("/login", authController.loginUserController)


/**
 * @route GET  /api/auth/logout
 * @description clear token from cookies and add token in blacklist
 * @access Public
 */

authRouter.get("/logout", authController.logoutUserController)


/**
 * @route GET/api/auth/Get-me
 * @description get the logged in user details
 * @access Private
 */

authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController)

module.exports = authRouter