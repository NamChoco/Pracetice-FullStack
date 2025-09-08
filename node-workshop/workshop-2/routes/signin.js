var express = require('express');
var router = express.Router();
var User = require('../models/users.model');
var bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
require("dotenv").config();

const findUser = async (Username) => {
    try {
        const user = await User.findOne({ username: Username });
        return {
            username: user.username,
            password: user.password,
            role: user.role,
        }
    } catch (error) {
        return error.message;
    }
}


const comparePassword = async (plainText, hashText) => {
    try {
        return await bcrypt.compare(plainText, hashText);
    } catch (error) {
        console.error("Error in bcrypt compare:", error);
        throw new Error("Error bcrypt compare");
    }
}

router.post('/', async (req, res) => {
    const { username, password } = req.body;

    try {
        // find user
        const searchName = await findUser(username);
        if (!searchName || !searchName.username) {
            return res.status(404).json({ message: "ไม่พบข้อมูลผู้ใช้งาน" });
        }

        // check
        const isMatch = await comparePassword(password, searchName.password);
        if (!isMatch) {
            return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });
        }

        const token = jwt.sign(
            { username: searchName.username, role: searchName.role },
            process.env.JWT_KEY,
            { expiresIn: "3h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // true เมื่อ deploy
            sameSite: "strict",
            maxAge: 3 * 60 * 60 * 1000, // 3 ชั่วโมง
            path: "/",
        });

        return res.status(200).json({
            user: {
                username: searchName.username,
                role: searchName.role,
            },
            token,
            state: true
        });

    } catch (error) {
        console.error("Login Error:", error.message);
        return res.status(500).json({ error: error.message });
    }
});

router.post('/logout', (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });
  return res.status(200).json({ message: "Logged out" });
});


module.exports = router;