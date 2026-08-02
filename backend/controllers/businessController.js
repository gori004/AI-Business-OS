const Business = require("../models/Business");
 
const createBusiness = async (req, res, next) => {
    try {
        const {
            name,
            industry,
            description,
            website
        } = req.body;

        const business = await Business.create({
            name,
            industry,
            description,
            website,

            // Client se owner nahi lenge
            owner: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Business created successfully",
            business
        });

    } catch (error) {
        next(error);
    }
};
const getMyBusinesses = async (req, res, next) => {
    try {
        const businesses = await Business.find({
            owner: req.user._id
        }).populate(
    "owner",
    "name email profilePhoto");

        return res.status(200).json({
            success: true,
            count: businesses.length,
            businesses
        });

    } catch (error) {
        next(error);
    }
};
const getBusinessById = async (req, res, next) => {
    try {
        const business = await Business.findOne({
            _id: req.params.id,
            owner: req.user._id
        }).populate(
            "owner",
            "name email profilePhoto"
        );

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found"
            });
        }

        return res.status(200).json({
            success: true,
            business
        });

    } catch (error) {
        next(error);
    }
};
const updateBusiness = async (req, res, next) => {
    try {
        // Allowlist: client sirf ye fields update kar sakta hai
        const allowedUpdates = {};

        if (req.body.name !== undefined) {
            allowedUpdates.name = req.body.name;
        }

        if (req.body.industry !== undefined) {
            allowedUpdates.industry = req.body.industry;
        }

        if (req.body.description !== undefined) {
            allowedUpdates.description = req.body.description;
        }

        if (req.body.website !== undefined) {
            allowedUpdates.website = req.body.website;
        }

        const business = await Business.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user._id
            },
            allowedUpdates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Business updated successfully",
            business
        });

    } catch (error) {
        next(error);
    }
};
const deleteBusiness = async (req, res, next) => {
    try {
        const business = await Business.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Business deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBusiness,
    getMyBusinesses,
    getBusinessById,
    updateBusiness,
    deleteBusiness
};