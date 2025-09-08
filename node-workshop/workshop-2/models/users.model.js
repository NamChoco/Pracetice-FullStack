const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {type: String},
    password: {type: String},
    firstName: {type: String},
    lastName: {type: String},
    sex: {type: String},
    age: {type: Number},
    role: {type: String},
}, {
    timestamps: true
})

module.exports = mongoose.model('users', userSchema)