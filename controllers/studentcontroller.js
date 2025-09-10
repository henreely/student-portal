const jwt = require('jsonwebtoken')
const Student = require('../models/student.model');


//GENERATE JWTOKEN

const generateToken = (student, secret, expiresIn) => {
    return jwt.sign(
        {email: student.email, studentId: student._id},
        secret,
        {expiresIn}
    )
}


exports.signup  = async (req, res, next) => {
    const{
        firstName,
        lastName,
        email,
        matricNo,
        password,
        passwordConfirm
    } = req.body; // object destructuiring

    // checkinmg if Student already exists in the database
   const existingStudent = await Student.findOne({email});
    if (existingStudent) {
        return next (new Error('Email already exist check your email.', 400));
    }

    // create a new Student
    const student = new Student({
        firstName,
        lastName,
        email,
        matricNo,
        password,
        passwordConfirm
    });
    const result = await student.save();
    res.status(201).json({
        message:"Student created succesfully",
        result });
    }
 exports.login = async (req, res, next) =>{
 const { email, password} = req.body;

//Checking if student exist on the db throuh the signing up
  if (!email || !password) {
    return next (new Error("Please provide email and password", 400));
  }

  //calling Student to login 
  const student = await Student.findOne({email}).select('+password');
  if (!student || !(await student.correctPassword(password, student.password))) {
    return next(new Error('Incorrect Email or Password, 401'));
 }

// Generating token before login Successful.
const access_token = generateToken(student, process.env.JWT_SECRET, process.env.EXPIRES_IN);


// save the login STUDENT
await student.save({validateBeforeSave: false});

res.status(200).json({
    student,
    access_token
});

 }
