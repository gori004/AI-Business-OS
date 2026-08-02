 const Business = require("../models/Business");
const AIConversation = require("../models/AIConversation");
const { askBusinessAI } = require("../services/aiService");

const askAI = async (req, res, next) => {
    console.log("✅ askAI controller reached");
    try {
        const { question } = req.body;

        if (
            !question ||
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Question is required"
            });
        }

        const business = await Business.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found"
            });
        }

        // Get recent conversation history
        const history = await AIConversation.find({
            user: req.user._id,
            business: business._id
        })
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        // Convert newest-first into oldest-first
        history.reverse();

        // Ask AI using business + previous conversation
        const answer = await askBusinessAI(
            business,
            question.trim(),
            history
        );

        // Save new conversation
        await AIConversation.create({
            user: req.user._id,
            business: business._id,
            question: question.trim(),
            answer
        });

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {
        next(error);
    }
};

const getAIHistory = async (req, res, next) => {
    try {
        const business = await Business.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!business) {
            return res.status(404).json({
                success: false,
                message: "Business not found"
            });
        }

        const conversations = await AIConversation.find({
            user: req.user._id,
            business: business._id
        })
            .sort({ createdAt: -1 })
            .limit(50);

        return res.status(200).json({
            success: true,
            count: conversations.length,
            conversations
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    askAI,
    getAIHistory
};