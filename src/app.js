const express = require('express');
const app = express();
const  cookieparser= require('cookie-parser');
app.use(cookieparser()); 
const authRoutes = require('./routes/authroutes');
const feedRoutes = require('./routes/authroutes');
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/feed", feedRoutes);


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});


module.exports = app;