const express = require('express');
const StudentController = require('../controllers/studentcontroller');
const router = express();

router.post('/signup', StudentController.signup);
router.post('/login', StudentController.login);

module.exports = router;