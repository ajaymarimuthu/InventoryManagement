const User = require('../models/userModel');
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" })
}


const registerUser = asyncHandler(async (req, res) => {

    // console.log('request body', req.body)

    const { name, email, password } = req.body;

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

    //creating new user
    const user = await User.create({
        name, email, password: password
    })

    //GenerateToken
    const token = generateToken(user._id)

    //send HTTP-only cookie

    res.cookie("token", token, {
        path: "/",
        httpOnly: true,
        expires: new Date(Date.now() + 1000 * 86400),
        sameSite: "none",
        secure: true  // this makrs the cookie to be useed only with https but currently in local development its only http.
        //the last two params will be executed only we deply the application

    })

    if (user) {
        const { _id, name, email, photo, phone, bio } = user
        res.status(201).json({
            _id, name, email, photo, phone, bio, token
        })

    }
    else {
        res.status(400)
        throw new Error('Invalid user data')
    }
})
module.exports = { registerUser }