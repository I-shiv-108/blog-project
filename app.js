const express = require('express');
const app = express();
const cookieParser = require('cookie-parser')
require('dotenv').config();

const connectDb = require('./db/connect');

const signupRouter = require('./routes/signup');
const loginRouter = require('./routes/login');
const homeRouter = require('./routes/home');
const profileRouter = require('./routes/profile');
const blogRouter = require('./routes/blog');
const viewRouter = require('./routes/view');
const homeProfileRouter = require('./routes/homeProfile');
const deletBlogRouter = require('./routes/deleteBlog');
const editBlogRouter = require('./routes/editblog');

app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'))

app.use('/',signupRouter);
app.use('/',loginRouter);
app.use('/',homeRouter);
app.use('/',profileRouter);
app.use('/',blogRouter);
app.use('/',viewRouter);
app.use('/',homeProfileRouter);
app.use('/',deletBlogRouter);
app.use('/',editBlogRouter);


app.set('view engine','ejs');

async function startServer() {
    await connectDb();

    app.listen(process.env.PORT,'0.0.0.0',()=>{
        console.log(`server is listening at localhost:${process.env.PORT}`);
    })
}

startServer();