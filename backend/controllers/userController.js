const User = require('../models/userModel');
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs")


const registerUser = asyncHandler(async (req, res) => {

    // console.log('request body', req.body)

    const { name, email, pconfig
         assword } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please fill in all fields')
    }

    if (password.length < 6) {
        res.status(400);
        throw new Error('Password must be at least 6 characters long')
    }

    //check if user already exists


    const existingUser = await User.findOne({ email });

    if (existingUser) {
        res.status(400)
        throw new Error('Email has already been registered');

    }


    //Encrypting Password before saving to DB

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt)


    //creating new user
    const user = await User.create({
        name, email, password: hashedPassword
    })

    if (user) {
        const { _id, name, email, photo, phone, bio } = user
        res.status(201).json({
            _id, name, email, photo, phone, bio
        })

    }
    else {
        res.status(400)
        throw new Error('Invalid user data')
    }
})
module.exports = { registerUser }