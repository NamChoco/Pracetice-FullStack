var express = require('express');
var router = express.Router();
var User = require('../models/users.model');
var bcrypt = require('bcrypt');

const checkExistingUser = async (Username) => {
    const user = await User.findOne({ username: Username })
    return user
}

const makeHash = async (text) => {
    try {
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedPassword = await bcrypt.hash(text, salt);
        return hashedPassword;
    } catch (error) {
        console.error(error);
    }
}

router.post('/', async (req, res) => {
    try {
        const { username, password, firstName, lastName, sex, age, role } = req.body;
        // Check existing username 
        const userExisting = await checkExistingUser(username);
        if (userExisting) return res.status(400).json({ state: false, message: 'ชื่อผู้ใช้ถูกใช้งานแล้ว' });

        // Make Hash
        const hashPassword = await makeHash(password);

        const data = new User({
            username: username,
            password: hashPassword,
            firstName: firstName,
            lastName: lastName,
            sex: sex,
            age: age,
            role: role
        })
        await data.save();
        return res.status(201).json({ message: "sign up successful", user: data });
    } catch (err) {
        console.error("Error on /register:", err.message);
        res.status(500).json({ error: err.message });
    }
})

module.exports = router;
