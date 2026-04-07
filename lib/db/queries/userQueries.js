const pool = require('../pool.js')

const userQueries = {
    createUser: async ( username, firstName, password, email) => {
        const client = await pool.connect();
        try {
            const data = await client.query(`
                INSERT INTO "user" (username, first_name, password, email)
                VALUES ($1, $2, $3, $4)
                RETURNING *
                `, [username, firstName, password, email]
            );
            const userData = data.rows[0];
            console.table(userData)
            return userData // return created row
        } catch (error) {
            return error
        }
        finally {
            client.release();
        }
    },
    deleteUser: async (username) => {
        const client = await pool.connect();
        try {
            const data = await client.query(`
                
            `, [])
            const rows = data.rows[0]

        } catch (error) {
            return error
        }
        finally {
            client.release();
        }
    },
    getUserAccountData: async (username) => {
        const client = await pool.connect();
        try {
            const data = await client.query(`
                SELECT * FROM "user"
                WHERE username = $1
            `, [username])
            const rows = data.rows

            return rows
        } catch (error) {
            return error
        }
        finally {
            client.release();
        }
    },
    getUserPassword: async (username) => {
        const client = await pool.connect();
        try {
            const data = await client.query(`
                SELECT password FROM "user"
                WHERE username = $1
            `, [username])
            const rows = data.rows[0]

        } catch (error) {
            return error
        }
        finally {
            client.release();
        }
    },
    checkUserExists: async (username, email) => {
        const client = await pool.connect();
        try {
            // query user by email
            const data = await client.query(`
                SELECT * FROM "user"
                WHERE email = $1
            `, [email])
            const accountData = data.rows

            return accountData

        } catch (error) {
            return error
        }
        finally {
            client.release();
        }
    }
}

module.exports = userQueries;