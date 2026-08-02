 const express = require("express");
 const aiLimiter = require("../middleware/aiLimiter");

const router = express.Router();

const {
    askAI,
    getAIHistory
} = require("../controllers/aiController");

const protect = require("../middleware/authMiddleware");
const validateObjectId = require("../middleware/validateObjectId");
const {
    aiQuestionValidation
} = require("../validators/aiValidator");

const validate = require("../middleware/validate");
 router.post(
    "/businesses/:id/ai",
    protect,
    validateObjectId,
    aiQuestionValidation,
    validate,
    askAI
);
module.exports = router;