const express = require("express");

const router = express.Router();

const orderManagementController =
require("../controllers/orderManagementController");

// Hiển thị danh sách order
router.get(
    "/orders",
    orderManagementController.getAllOrders
);

// Hiển thị form thêm order
router.get(
    "/add",
    orderManagementController.showAddForm
);

// Xử lý thêm order
router.post(
    "/add",
    orderManagementController.addOrder
);

// Xóa order
router.get(
    "/delete/:id",
    orderManagementController.deleteOrder
);

// Hiển thị form cập nhật order
router.get(
    "/update/:id",
    orderManagementController.showUpdateForm
);

// Xử lý cập nhật order
router.post(
    "/update/:id",
    orderManagementController.updateOrder
);

module.exports = router;