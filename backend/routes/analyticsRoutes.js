const Business = require("../models/Business");
const AIConversation = require("../models/AIConversation");

const getAnalytics = async (req, res, next) => {

    try {

        const businesses = await Business.find({
            owner: req.user._id
        });

        const aiChats = await AIConversation.find({
            user: req.user._id
        });

        const industries = {};

        businesses.forEach((business) => {

            industries[business.industry] =
                (industries[business.industry] || 0) + 1;

        });

        const pieData = Object.keys(industries).map(key => ({
            name: key,
            value: industries[key]
        }));

        res.json({

            totalBusinesses: businesses.length,

            totalAIChats: aiChats.length,

            industries: pieData

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    getAnalytics
};