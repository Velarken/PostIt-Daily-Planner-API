const jwt = require('jsonwebtoken');
require('dotenv').config();

const jsonwebtoken = {
    createToken: ( userData ) => {
        const user = { user: userData }
        const accessToken = jwt.sign( user, process.env.TOKENSECRET )
        return { accessToken }
    },
    tokenAuth: ( req, res, next ) => {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (token == null ) return res.sendStatus(401).json({
            message: 'Token not present. Please sign in again.'
        });

        jwt.verify(token, process.env.TOKENSECRET, (error, user) => {
            if (error) return res.sendStatus(403).json({
                message: error
            });

            req.user = user;
            next();
        })
    },
    refreshToken: () => {
        
    }
}
module.exports = jsonwebtoken;