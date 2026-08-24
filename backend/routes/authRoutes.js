const express = require("express");
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const router = express.Router();

router.post("/login", async (req, res, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        let customer = await Customer.findOne({ email });

        if (!customer) {
            customer = await Customer.create({
                name: "QuickBite Customer",
                email: email
            });
        }

        const token = jwt.sign(
            {
                id: customer._id,
                email: customer.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            success: true,
            token,
            customer
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;