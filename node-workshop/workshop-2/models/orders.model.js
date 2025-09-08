const mongoose = require("mongoose");

const ordersSchema = new mongoose.Schema({
    code: {type: String},
    list: [ { 
        code: {type: String},
        amount: {type: Number},
        price: {type: Number}
     }],
    buyer: {type: String},
    total: {type: String},
}, {
    timestamps: true
})

module.exports = mongoose.model('orders', ordersSchema)
