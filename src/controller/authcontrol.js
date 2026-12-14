
const usermodel = require('../models/usermodel');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        // Check if email already exists
        const isExistingUser = await usermodel.findOne({ email });

        if (isExistingUser) {
            return res.status(409).json({
                message: 'User with this email already exists'
            });
        }

        // Create new user
        const newUser = new usermodel({
            username,
            email,
            password
        });

        await newUser.save();

        // Generate JWT
        const token = jwt.sign(
            { id: newUser._id },
            process.env.jwt,
            { expiresIn: '7d' }
        );

        // Store JWT in cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
}


async function getFeed(req, res) {
    try {
        // Get JWT from cookie
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: 'Please login first'
            });
        }

        // Verify JWT
        const decoded = jwt.verify(token, process.env.jwt);

        // Find logged-in user
        const user = await usermodel.findById(decoded.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'Authorization successful',
            user
        });

    } catch (error) {
        res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
}

module.exports = { registerUser, getFeed };
