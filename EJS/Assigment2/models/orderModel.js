const mongoose = require("mongoose");

const orderSchema =
new mongoose.Schema({

    customerName: {
        type: String,
        
    },

    productName: {
        type: String,
        
    },

    quantity: {
        type: Number,
        
    },
    orderDate:Date,

    totalPrice: {
        type: Number
        
    },
    

});

module.exports =
mongoose.model(
    "Order",
    orderSchema
);