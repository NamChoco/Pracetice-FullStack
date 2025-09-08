var express = require('express');
var router = express.Router();
var userSchema = require('../models/users.model')

/* GET users listing. */
router.get('/', async function (req, res, next) {
  let users = await userSchema.find()
  return res.json(users);
  // res.send(users);
});

router.post('/', async (req, res) => {
  const { name, age } = req.body
  const user = new userSchema({
    name,
    age
  })

  await user.save()
  res.status(201)
});

router.put('/:id', async (req, res) => {
  let {id} = req.params;
  let {name, age, email, phone } = req.body
  let data = await userSchema.findByIdAndUpdate(
    id, {
      name: name,
      age: age,
      email: email,
      phone: phone
    }, {
      new: true
    }
  )
  res.status(201).send(data)
})

router.delete('/:id', async (req, res) => {
  let {id} = req.params;
  let data = await userSchema.findByIdAndDelete(id)
  res.status(200).send(data)
})


module.exports = router;
