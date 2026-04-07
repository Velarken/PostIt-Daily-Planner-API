const { Router } = require('express');
const userRouter = Router();
const userController = require('../controllers/userController.js')


// login | logout | signup | account deletion
userRouter.post('/signup', userController.newUserSignUp);
userRouter.post('/login', userController.loginUser)

module.exports = userRouter;