const express = require('express');
const userRouter = require('./src/routes/userRouter.js');
const taskRouter = require('./src/routes/taskRouter.js');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/user', userRouter);
app.use('task', taskRouter);

app.listen(3000, () => {
    console.log('Listening on port 3000.')
});