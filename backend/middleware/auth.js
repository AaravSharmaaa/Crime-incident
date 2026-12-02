const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes
const protect = async (req, res, next) => {
    let token;

    // Extract Bearer token if present
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    // Development bypass: when enabled, auto-assign a dev admin user so protected routes are accessible without credentials.
    if (process.env.NODE_ENV === 'development' && process.env.ENABLE_DEV_LOGIN === 'true') {
        try {
            const devEmail = process.env.DEV_EMAIL || 'dev@local.com';
            let devUser = await User.findOne({ email: devEmail });

            if (!devUser) {
                devUser = await User.create({
                    name: 'Dev User',
                    email: devEmail,
                    password: process.env.DEV_PASSWORD || 'devpass',
                    role: 'admin',
                    isActive: true
                });
            }

            req.user = devUser;
            return next();
        } catch (err) {
            console.error('Dev auth bypass error:', err.message || err);
            // Fall through to normal behavior if dev bypass fails
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'User not found'
            });
        }

        if (!req.user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'User account is deactivated'
            });
        }

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }
};

// Grant access to specific roles
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `User role '${req.user.role}' is not authorized to access this route`
            });
        }
        next();
    };
};

module.exports = { protect, authorize };
