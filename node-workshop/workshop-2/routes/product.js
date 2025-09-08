var express = require('express');
var router = express.Router();
var Product = require('../models/products.model')

// Get All
router.get('/', async (req, res) => {
    try {
        const data = await Product.find({});
        res.send(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

// Get by ID
router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params
        const data = await Product.findById(id);
        if (!data) return res.status(404).send("Not found")
        res.send(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
})
// Create 
// router.post('/', async (req, res) => {
//   try {
//     const { code, name, descript, price, amount } = req.body;

//     if (price < 0) {
//       return res.status(400).send("Price cannot be negative");
//     }
//     if (amount < 0) {
//       return res.status(400).send("Amount cannot be negative");
//     }

//     const data = new Product({
//       code,
//       name,
//       descript,
//       price,
//       amount,
//       image,
//     });

//     await data.save();
//     res.send(data);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

router.post('/', async (req, res) => {
  try {
    const { name, descript, price, amount, image } = req.body;

    if (price < 0) {
      return res.status(400).send("Price cannot be negative");
    }
    if (amount < 0) {
      return res.status(400).send("Amount cannot be negative");
    }

    // หา code ล่าสุด
    const lastProduct = await Product.findOne({}).sort({ code: -1 }).exec();
    let newCode = 'P001'; // default ถ้าไม่มีสินค้า
    if (lastProduct) {
      const match = lastProduct.code.match(/\d+$/); // ดึงเลขท้าย
      const number = match ? parseInt(match[0]) + 1 : 1;
      const prefix = lastProduct.code.replace(/\d+$/, '');
      newCode = prefix + number.toString().padStart(3, '0');
    }

    const data = new Product({
      code: newCode,
      name,
      descript,
      price,
      amount,
      image: image || ''
    });

    await data.save();
    res.send(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
});



// Update
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { code, name, descript, price, amount } = req.body;


    if (price < 0) {
      return res.status(400).send("Price cannot be negative");
    }
    if (amount < 0) {
      return res.status(400).send("Amount cannot be negative");
    }

    const data = await Product.findByIdAndUpdate(
      id,
      { code, name, descript, price, amount },
      { new: true }
    );

    if (!data) {
      return res.status(404).send("Product not found");
    }

    res.status(200).send("Update Success");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Delete
router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params
        await Product.findByIdAndDelete(id)
        res.status(200).send("Delete Complete")
    } catch (error) {
        res.status(500).send(error.message)
    }
})


module.exports = router