 const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// REGISTER
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

// LOGIN
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const matched = await bcrypt.compare(
            password,
            user.password
        );

        if (!matched) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "15m"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });
    } catch (error) {
        next(error);
    }
};

// GET USERS
const getUsers = async (req, res, next) => {
    try {
        const page = Math.max(Number(req.query.page) || 1, 1);

        const limit = Math.min(
            Math.max(Number(req.query.limit) || 10, 1),
            100
        );

        const search = req.query.search || "";

        const safeSearch = search.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const query = {
            $or: [
                {
                    name: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                },
                {
                    email: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                }
            ]
        };

        const skip = (page - 1) * limit;

        const totalUsers = await User.countDocuments(query);

        const users = await User.find(query)
            .select("-password")
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            currentPage: page,
            totalPages: Math.ceil(totalUsers / limit),
            totalUsers,
            users
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE USER
const updateUser = async (req, res, next) => {
    try {
        const isOwner =
            req.user._id.toString() === req.params.id;

        const isAdmin =
            req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "You cannot update this user"
            });
        }

        const allowedUpdates = {};

        if (req.body.name !== undefined) {
            allowedUpdates.name = req.body.name;
        }

        if (req.body.email !== undefined) {
            allowedUpdates.email = req.body.email;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            allowedUpdates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json(updatedUser);
    } catch (error) {
        next(error);
    }
};

// CHANGE PASSWORD
const changePassword = async (req, res, next) => {
    try {
        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                message: "Old and new password are required"
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const matched = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!matched) {
            return res.status(400).json({
                message: "Old password is incorrect"
            });
        }

        const samePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (samePassword) {
            return res.status(400).json({
                message: "New password must be different"
            });
        }

        user.password = await bcrypt.hash(
            newPassword,
            10
        );

        await user.save();

        return res.status(200).json({
            message: "Password changed successfully"
        });
    } catch (error) {
        next(error);
    }
};
  const uploadProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const uploadResult = await new Promise(
            (resolve, reject) => {

                const stream =
                    cloudinary.uploader.upload_stream(
                        {
                            folder:
                                "ai-business-os/profile-photos",
                            resource_type: "image"
                        },

                        (error, result) => {
                            if (error) {
                                return reject(error);
                            }

                            resolve(result);
                        }
                    );

                stream.end(req.file.buffer);
            }
        );

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                profilePhoto: uploadResult.secure_url
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "Profile photo uploaded successfully",
            user
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    getUsers,
    updateUser,
    changePassword,
    uploadProfilePhoto 
} ; 