var express = require('express');
var router = express.Router();
var Orders = require('../models/orders.model')
var Products = require('../models/products.model')

// Get All
router.get('/', async (req, res) => {
    try {
        const data = await Orders.find({});
        res.send(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
})

// Get by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params
        const data = await Orders.findById(id);
        if (!data) return res.status(404).send("Not found")
        res.send(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
})
// Create 
router.post('/', async (req, res) => {
    try {
        const { code, list, buyer, total } = req.body;

        for (const i of list) {
            if (i.amount <= 0) {
                return res.status(400).send(`Invalid amount for product ${i.code}`);
            }
            if (i.price <= 0) {
                return res.status(400).send(`Invalid price for product ${i.code}`);
            }
        }

        const data = new Orders({
            code,
            list,
            buyer,
            total,
        });

        for (const i of list) {
            const product = await Products.findOne({ code: i.code });

            if (!product) {
                return res.status(400).send(`Product ${i.code} not found`);
            }

            if (product.amount < i.amount) {
                return res
                    .status(400)
                    .send(`Not enough items for ${product.name || i.code}`);
            }

            product.amount = product.amount - i.amount;

            await product.save();
        }

        await data.save();
        res.send(data);
    } catch (error) {
        res.status(500).send(error.message);
    }
});


module.exports = router