const express = require('express');
const authRouters = require('./routes/auth.router');
const postsRouters = require('./routes/posts.router');

const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json());

app.use(cookieParser());
app.use('/api/auth', authRouters);
app.use('/api/post', postsRouters);

module.exports = app;