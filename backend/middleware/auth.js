const jwt = require('jsonwebtoken');
const User = require('../models/user');

exports.protect = async (req, res, next) => {
    let token;

    // Check if the header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 1. Get the token from the header (e.g., "Bearer eyJhbGci...")
            token = req.headers.authorization.split(' ')[1];

            // 2. Verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Find the user by ID from the token payload and attach to request
            //    We exclude the password from the user object
            req.user = await User.findById(decoded.id).select('-password');
            
            // 4. Move to the next middleware/controller
            return next();

        } catch (error) {
            // This will catch errors from jwt.verify()
            console.error(error);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // This handles the case where there is no token in the header
    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};