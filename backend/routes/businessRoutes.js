 const express = require("express");
const router = express.Router();

const {
    createBusiness,
    getMyBusinesses,
    getBusinessById,
    updateBusiness,
    deleteBusiness
} = require("../controllers/businessController");

const protect = require("../middleware/authMiddleware");
const validateObjectId = require("../middleware/validateObjectId");

// CREATE BUSINESS
router.post(
    "/businesses",
    protect,
    createBusiness
);

// GET MY BUSINESSES
router.get(
    "/businesses",
    protect,
    getMyBusinesses
);

// GET SINGLE BUSINESS
router.get(
    "/businesses/:id",
    protect,
    validateObjectId,
    getBusinessById
);

// UPDATE BUSINESS
router.put(
    "/businesses/:id",
    protect,
    validateObjectId,
    updateBusiness
);

// DELETE BUSINESS
router.delete(
    "/businesses/:id",
    protect,
    validateObjectId,
    deleteBusiness
);

module.exports = router;