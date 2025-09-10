const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title']
  },
  code: {
    type: String,
    required: [true, 'Please provide a course code']
  },
  unit: {
    type: Number,
    required: [true, 'Please provide course unit']
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  }
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;