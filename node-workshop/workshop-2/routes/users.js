var express = require('express');
var router = express.Router();
var User = require('../models/users.model');
const { default: mongoose } = require('mongoose');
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

//  GET users all 
router.get('/', async (req, res, next) => {
  try {
    const data = await User.find()
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json(err.message)
  }
});

// Get users by id
router.get('/:id', async (req, res,) => {
  try {
    const { id } = req.params;
    let data = await User.findById(id)
    return res.status(200).json(data)
  } catch (err) {
    return res.status(500).json(err.message)
  }
})

// Create user
router.post('/', async (req, res) => {
  try {
    const { username, password, firstName, lastName, sex, age, role } = req.body;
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
  } catch (error) {
    console.error("Error on /register:", err.message);
    res.status(500).json({ error: err.message });
  }
})

// Update user
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const ObjectId = mongoose.Types.ObjectId;

    if (!ObjectId.isValid(id)) {
      return res.status(400).send("Invalid ID");
    }

    if (req.body.username) {
      const existUser = await User.findOne({ 
        username: req.body.username, 
        _id: { $ne: id } 
      });
      if (existUser) {
        return res.status(400).send("Username already exists");
      }
    }

    const updateData = await User.findByIdAndUpdate(
      id,
      {
        username: req.body.username,
        password: req.body.password,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        sex: req.body.sex,
        age: req.body.age,
        role: req.body.role,
      },
      { new: true }
    );

    if (!updateData) {
      return res.status(404).send("User not found");
    }

    return res.status(200).json(updateData);
  } catch (err) {
    return res.status(500).json(err.message);
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params
    await User.findByIdAndDelete(id)
    res.status(200).send("Success")
  } catch (error) {
    res.status(500).send(error.message);
  }

})

module.exports = router;
