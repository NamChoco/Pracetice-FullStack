const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {type: String},
    age: {type: String},
    email: {type: String},
    phone: {type: String},
}, {
    timestamps: true
})

module.exports = mongoose.model('users', userSchema)