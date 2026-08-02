const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        industry: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: ""
        },

        website: {
            type: String,
            trim: true,
            default: ""
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Business",
    businessSchema
);