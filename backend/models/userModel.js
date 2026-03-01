const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a name']
        },
        email: {
            type: String,
            required: [true, 'Please add a email'],
            unique: true,
            trim: true,
            match: [/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, 'Please enter a valid email'
            ]
        },
        password: {
            type: String,
            required: [true, 'Please add a password'],
            minLength: [6, 'Password must be at least  characters'],
            // maxLength: [23, 'Password must not be more than 23 characters']
        },
        photo: {
            type: String,
            required: [true, 'Please add a photo'],
            default: "https://i.ibb.co/4pDNDk1/avatar.png"
        },
        phone: {
            type: String,
            default: "+91"

        },
        bio: {
            type: String,
            maxLength: [250, 'Bio must not be more than 250 characters']
        }
    },

    {
        timestamps: true
    }
)

// Encrypt password before saving to DB
// Below fucntion is a way to execute some code before saving the data to DB. Here we are hashing the password before saving to DB.


userSchema.pre("save", async function () {
    // if password isn't modified, just continue
    if (!this.isModified("password")) {
        return;
    }
    // Encrypting password before saving to DB
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    // no need to call next() when using async middleware
})


const User = mongoose.model('User', userSchema);

module.exports = User;