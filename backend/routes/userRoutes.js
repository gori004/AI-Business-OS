 const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
    register,
    login,
    getUsers,
    updateUser,
    changePassword,
    uploadProfilePhoto
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const loginLimiter = require("../middleware/loginLimiter");

const {
    registerValidation,
    loginValidation
} = require("../validators/userValidator");

router.post(
    "/register",
    registerValidation,
    validate,
    register
);

router.post(
    "/login",
    loginLimiter,
    loginValidation,
    validate,
    login
);

router.get(
    "/users",
    protect,
    getUsers
);

router.put(
    "/users/:id",
    protect,
    updateUser
);

router.put(
    "/change-password",
    protect,
    changePassword
);
router.post(
    "/profile-photo",
    protect,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

module.exports = router;