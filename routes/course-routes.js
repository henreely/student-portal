const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const protect = require('../middleware/authMiddleware'); 

// Protected routes
router.post('/create-course', protect, courseController.createCourse);
router.get('/courses', protect, courseController.getCourses);
router.get('/courses/:id', protect, courseController.getCourseById);
router.put('/courses/:id', protect, courseController.getCourseById);
router.delete('/courses/:id', protect, courseController.getCourseById);
 
module.exports = router;