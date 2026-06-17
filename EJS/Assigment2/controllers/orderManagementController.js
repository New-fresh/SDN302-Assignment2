const Product =
require("../models/productModel");

const Order =
require("../models/orderModel");



// view Orders

exports.getAllOrders =
async (req, res) => {

    const orders =
    await Order.find();

    res.render(
        "order",
        {
            orders
        }
    );
};



// Delete Order

exports.deleteOrder =
async (req, res) => {

    await Order.findByIdAndDelete(
        req.params.id
    );

    res.redirect(
        "/orders"
    );
};



// Form Add Order

exports.showAddForm =
async (req, res) => {

    const products =
    await Product.find();

    res.render(
        "createOrder",
        {
            products
        }
    );
};



// Add Order

exports.addOrder =
async (req, res) => {

    const {
        customerName,
        productName,
        quantity,
        orderDate
    } = req.body;

    const product =
    await Product.findOne({
        productName
    });

    if (!product) {

        return res.send(
            "Product does not exist"
        );

    }

    const totalPrice =
        product.unitPrice *
        quantity;

    await Order.create({

        customerName,
        productName,
        quantity,
        orderDate,
        totalPrice

    });

    res.redirect(
        "/orders"
    );
};



// Form Update

exports.showUpdateForm =
async (req, res) => {

    const order =
    await Order.findById(
        req.params.id
    );

    const products =
    await Product.find();

    res.render(
        "updateOrder",
        {
            order,
            products
        }
    );
};



// Update Order

exports.updateOrder =
async (req, res) => {

    const {
        customerName,
        productName,
        quantity,
        orderDate
    } = req.body;

    const product =
    await Product.findOne({
        productName
    });

    

    const totalPrice =
        product.unitPrice *
        quantity;

    await Order.findByIdAndUpdate(

        req.params.id,

        {
            customerName,
            productName,
            quantity,
            orderDate,
            totalPrice
        }

    );

    res.redirect(
        "/orders"
    );

};