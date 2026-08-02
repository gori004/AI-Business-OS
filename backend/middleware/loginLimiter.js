 const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
    // Testing: 1 minute
    windowMs: 60 * 1000,

    // Maximum 3 requests
    limit: 3,

    message: {
        message: "Too many login attempts. Please try again later."
    },

    standardHeaders: true,
    legacyHeaders: false
});

module.exports = loginLimiter;