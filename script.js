const userQueries = require('./db/queries/userQueries.js')

// userQueries.createUser('daBigGuy', 'admin', 12345)
userQueries.getUserAccountData('daBigGuy')