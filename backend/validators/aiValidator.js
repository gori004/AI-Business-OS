const { body } = require("express-validator");

const aiQuestionValidation = [
    body("question")
        .isString()
        .withMessage("Question must be a string")
        .trim()
        .notEmpty()
        .withMessage("Question is required")
        .isLength({ min: 3, max: 1000 })
        .withMessage(
            "Question must be between 3 and 1000 characters"
        )
];

module.exports = {
    aiQuestionValidation
};