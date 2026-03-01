const express = require("express");
const cors = require("cors")
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const userRoute = require('./routes/userRoute');
const errorHandler = require("./middleWare/errorMiddleware");
const cookieParser = require("cookie-parser")


const app = express();

//middlewares
app.use(express.json())
app.use(cookieParser())
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use(bodyParser.json())


//Routes middleware
app.use('/api/users', userRoute)



app.get('/', (req, res) => {
    res.send('Connected to base')
})

const PORT = process.env.PORT || 4000

//Error Middleware
app.use(errorHandler);


//COnnect To MongoDB
mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(PORT, () => {
        console.log('server connected at PORT', PORT);

    })
}).catch(err => {
    console.log('error', err);

}) 
