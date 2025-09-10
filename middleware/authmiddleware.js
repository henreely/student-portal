const jwt = require('jsonwebtoken');
const Student = require('../models/student.model');

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the student in DB
        const student = await Student.findById(decoded.studentId).select('-password');
        if (!student) {
            return res.status(401).json({ message: 'Student not found. Invalid token.' });
        }

        // Attach student to request
        req.student = student;
        next();

    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token.' });
    }
};

module.exports = authMiddleware;
