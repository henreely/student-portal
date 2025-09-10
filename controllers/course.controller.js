const Course = require('../models/course.model');

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      title: req.body.title || "Introduction to Business Environment",
      code: req.body.code || "BUS101",
      unit: req.body.unit || 3,
      student: req.student._id
    });
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getCourses = async (req, res) => {
  const courses = await Course.find({ student: req.student._id });
  res.status(200).json(courses);
};

exports.getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id).populate('student', 'firstName lastName email');
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.status(200).json(course);
};

//update Course by Id
exports.updateCourseById = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidator: true
     });

     if (!updated) {
        return res.status(404).json({ message: 'Course not found' });
     }

     res.status(200).json({
        message: 'Course updated successfully',
        data: updated
     });
    } catch (error) {
        res.status(400).json({
            message: 'Error updating course',
            error: error.message
        });
    }
};


// Delete passenger by ID
exports.deleteCourse= async (req, res) => {
    try {
        const deleted = await Course.findByIdAndDelete(req.params.id);
        if (!deleted) {
         return res.status(404).json({ message: 'Course not found'});
        }

        return res.status(200).json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting course",
            error: error.message
        });
    }
}