 const { body } = require("express-validator");
const User = require("../models/User");

// Register validation
const registerValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters"),

    body("email")
        .isString()
        .withMessage("Email must be a string")
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email")
        .normalizeEmail()
        .custom(async (email) => {
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                throw new Error("Email already registered");
            }

            return true;
        }),

    body("password")
        .isString()
        .withMessage("Password must be a string")
        .isStrongPassword()
        .withMessage(
            "Password must contain at least 8 characters, uppercase, lowercase, number and special character"
        )
];

// Login validation
const loginValidation = [
    body("email")
        .isString()
        .withMessage("Email must be a string")
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email")
        .normalizeEmail(),

    body("password")
        .isString()
        .withMessage("Password must be a string")
        .notEmpty()
        .withMessage("Password is required")
];

module.exports = {
    registerValidation,
    loginValidation
};