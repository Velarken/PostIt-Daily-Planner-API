const { Router } = require('express');

const taskController = require('../controllers/taskController.js')

const taskRouter = Router();

// CRUD operations
taskRouter.post('/create', taskController.createTask)

module.exports = taskRouter;