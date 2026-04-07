const pool = require('../pool.js');

const taskQueries = {
    getAllTasksInList: async ( listId, userId ) => {
        const client = pool.connect();
        try {
            const data = await client.query(`
                SELECT * FROM tasks
                WHERE user_id = $1 && list_id = $2
                ORDER BY list_name ASC
            `, [userId, listId]);
            const rows = data.rows[0];

            return rows;
        } catch (error) {
            throw error
        } finally {
            client.release();
        }
    },
    createTask: async ( listId, listName, userId, taskDescription ) => {
        const client = pool.connect();
        try {
            const data = (await client).query(`
                INSERT INTO tasks (list_id, list_name, user_id, task_description, is_completed)
                VALUES($1, $2, $3, $4, $5)
                RETURNING *
            `, [listId, listName, userId, taskDescription]);
            const rows = data.rows;

            return rows;
        } catch (error) {
            throw error
        } finally {
            client.release();
        }
    },
    updateDescription: async ( listId ) => {
        const client = pool.connect();
        try {
            const data = await client.query(`
                
            `)
            return 
        } catch (error) {
            throw error
        } finally {
            client.release();
        }
    },
    updateCompletionStatus: async ( listId ) => {
        const client = pool.connect();
        try {
            const data = await client.query(`
                
            `)
            return 
        } catch (error) {
            throw error
        } finally {
            client.release();
        }
    },
    deleteTask: async ( listId ) => {
        const client = pool.connect();
        try {
            const data = await client.query(`
                
            `)
            return 
        } catch (error) {
            throw error
        } finally {
            client.release();
        }
    }
}

module.exports = taskQueries;