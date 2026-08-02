 const multer = require("multer"); 
 const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            success: false,
            message: "File size must be less than 2MB"
        });
    }

    if (err.status === 429) {
        return res.status(429).json({
            success: false,
            message:
                "AI service is currently busy or rate limited. Please try again later."
        });
    }

    if (err.status === 401) {
        return res.status(502).json({
            success: false,
            message: "AI service authentication failed"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

module.exports = errorHandler;