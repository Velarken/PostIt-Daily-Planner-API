const { body } = require('express-validator');

const inputValidation = {
    userSignUp: [
        body('username').trim()
            .isAlphanumeric().withMessage('Username can only contain letters and numbers')
            .isLength({ min: 2, max: 12 }).withMessage('Username should be between 2 - 12 characters')
            .escape(),
        body('firstName').trim()
            .isAlpha().withMessage('First name should only include letters.')
            .isLength({ min: 1, max: 16 }).withMessage('First name should be between 1 - 16 letters.')
            .escape(),
        body('email').trim()
            .isEmail().withMessage('Email is improperly formatted.')
            .normalizeEmail().escape(),
        body('password').trim()
            .isLength({ min: 8, max: 24}).withMessage('Password should be between 8 - 24 characters.')
            .escape()
    ],
    userLogin: [
        body('username').trim()
            .isAlphanumeric().withMessage('Username can only contain letters and numbers')
            .isLength({ min: 2, max: 12 }).withMessage('Username should be between 2 - 12 characters')
            .escape(),
        body('password').trim()
            .isLength({ min: 8, max: 24}).withMessage('Password should be between 8 - 24 characters.')
            .escape()
    ],
    createTask: [
        body('listName').trim()
            .isLength({ min: 3, max: 64}).escape(),
        body('taskDescription').trim()
            .isLength({ max: 240 }).escape()
    ],
    searchTaskInList: [

    ],
    searchListByName: [
        
    ]
}

module.exports = inputValidation