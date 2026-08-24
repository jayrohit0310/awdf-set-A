const express = require("express");
const Order = require("../models/Order");

const router = express.Router();


// CREATE ORDER
router.post("/", async (req, res, next) => {
    try {
        const {
            customerId,
            restaurantId,
            items,
            totalAmount
        } = req.body;

        const order = new Order({
            customerId,
            restaurantId,
            items,
            totalAmount
        });

        const savedOrder = await order.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: savedOrder
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors: Object.values(error.errors).map(
                    err => err.message
                )
            });
        }

        next(error);
    }
});


// GET CUSTOMER ORDERS
router.get("/", async (req, res, next) => {
    try {
        const orders = await Order.find({
            customerId: req.user.id
        })
        .populate("customerId", "name email")
        .populate("restaurantId", "name cuisine");

        res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {
        next(error);
    }
});


// UPDATE ORDER STATUS
router.patch("/:id/status", async (req, res, next) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!order) {
            return res.status(400).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            data: order
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid order status"
            });
        }

        next(error);
    }
});

module.exports = router;