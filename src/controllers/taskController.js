const { validationResult } = require('express-validator');
const taskQueries = require('../../lib/db/queries/taskQueries.js');
const taskValidation = require('../../lib/inputValidation.js');

const taskController = {
    createTask: [ taskValidation.createTask, async ( req, res ) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                service: 'Create Task in List',
                errors
            })
        }

        const { listId, listName, userId, taskDescription } = req.body;
        const taskData = await taskQueries.createTask(listId, listName, userId, taskDescription);
        
        return res.status(201).json({
            message: 'task written to db',
            data: taskData,
        })
    }],
    updateTaskCompletion: [],
    updateTaskDescription: [],
    deleteTask: [],
    getAllTasksInList: [],
    getSingleTaskFromList: []
}

module.exports = taskController;