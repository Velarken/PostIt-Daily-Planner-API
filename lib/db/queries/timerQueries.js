const pool = require('../pool.js')

const timerQueries = {
    getAllTimersByUser: async (userId) => {
        const client = pool.connect()
        try {
            const data = client.query(`
                SELECT * FROM timer
                WHERE user_id = $1
            `, [userId])
            const rows = data.rows[0]

            return rows
        } catch (error) {
            throw error
        } finally {
            client.release()
        }
    },
    addTimerForUser: async (userId, description, successStatus) => {
        const client = pool.connect()
        try {
            const data = (await client).query(`
                INSERT INTO timer (user_id, timer_desc, wasCompleted)
                VALUES ($1, $2, $3)
                RETURNING *
            `, [])
            const rows = data.rows
            return rows
        } catch (error) {
            throw error
        } finally {
            client.release()
        }
    }
}

module.exports = timerQueries;