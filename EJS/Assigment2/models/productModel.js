const mongoose = require("mongoose");

const productSchema =
new mongoose.Schema({

    productName: {
        type: String,
        
    },

    category: {
        type: String,
        
    },

    stockStatus: {
        type: String,
        enum: [
            "in_stock",
            "out_of_stock",
            "discontinued"
        ],
        
    },

    unitPrice: {
        type: Number,
        
    },
    tags: {
        type: [String]       
    }

});

module.exports =
mongoose.model(
    "Product",
    productSchema
);