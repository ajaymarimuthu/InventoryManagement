const express = require("express");
const cors = require("cors")
const dotenv = require("dotenv").config()
const mongoose = require("mongoose")
const bodyParser = require("body-parser")




const app = express();

const PORT = process.env.PORT || 4000

//COnnect To MongoDB

mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(PORT, () => {
        console.log('server connected at PORT', PORT);

    })
}).catch(err => {
    console.log('error', err);

})

app.listen(PORT, () => {

})
