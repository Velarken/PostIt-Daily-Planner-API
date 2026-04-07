const bcrypt = require('bcrypt');
const userQueries = require("../../lib/db/queries/userQueries");
const validateNewUser = require('../../lib/inputValidation.js')
const { validationResult } = require('express-validator');
const jwt = require('../../lib/jwt.js');
require('dotenv').config();

const userController = {
    newUserSignUp: [ validateNewUser.userSignUp, async ( req, res ) => {
        // handle validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                service: 'Create New User',
                errors
            })
        }
        // verify email is not already in use
        const { username, firstName, password, email } = req.body
        const verifyUser = await userQueries.checkUserExists(username, email)
        if (verifyUser.length != 0) {
            return res.status(409).json({
                message: 'The email you entered has already been registered. Please try another email for account creation, or request an account lookup.'
            })
        }
        // create user in db
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await userQueries.createUser( username, firstName, hashedPassword, email );
        
        return res.status(201).json({
            message: 'Created user account!',
            data: newUser
        })
    }],
    loginUser: [validateNewUser.userLogin, async ( req, res ) => {
        // handle validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                service: 'Create New User',
                errors
            })
        }

        const { username, password } = req.body;
        const userData = await userQueries.getUserAccountData(username);
        if (userData.length == 0) {
            return res.status(401).json({
                message: 'Incorrect username. Please try again.'
            })
        }

        // Authentication
        const comparePassword = await bcrypt.compare(password, userData[0].password)

        if (!comparePassword) return res.status(400).json({message: 'Passwords do not match.'})
        // JWT Authorization
        const tokenData = {
            id: userData.id,
            username: userData.username,
            firstName: userData.firstName,
            email: userData.email
        };
        const token = jwt.createToken(tokenData, process.env.TOKENSECRET, { expiresIn: '1h' })
        const cookie = JSON.stringify({token}, { expiresIn: 60*60*100, httpOnly: true })

        res.cookie('JWT', cookie)
        res.status(200).json({
            message: 'Successful login. Save JWT from cookie to localStorage for persistant auth.'
        })
    }],
}
module.exports = userController;