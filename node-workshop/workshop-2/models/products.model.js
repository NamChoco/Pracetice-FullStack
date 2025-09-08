const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    code: {type: String},
    name: {type: String},
    descript: {type: String},
    price: {type: Number},
    amount: {type: Number},
    image: {type: String}

}, {
    timestamps: true
})

module.exports = mongoose.model('products', productSchema)
