const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');

const studentSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, `please tell us your full name`]
    },
    lastName: {
        type: String,
        required: [true, `Please tell us your department`]
    },
    email: {
        type: String,
        required: [true, `provide a valid matric number`],
        unique: true,
        validate: [validator.isEmail, 'please provide a valid mail']
    },
    
    matricNo: {
        type: String,
      required:[true, 'please tell us your grade']
    },

    password: {
      type: String,
        required: [true, 'Please provide a password'],
        minlength: 8,
        select: false
    }

}, {timestamps: true});

//virtual field for password confirmatyion.
studentSchema.virtual('passwordConfirm').get(function() {
return this._passwordConfirm;
});


//validate password confirmation 
studentSchema.pre('save', async function(next) {
    if (!this.isModified('password') || this.isNew) return next();

    if (this.password !== this.passwordConfirm) {
        return next(new Error("Password are not the same!"));
    }  
    
    next();
});

//hash the password before saving it to the database

studentSchema.pre('save', async function(next)  {
   if (!this.isModified('password')) return next();

 this.password = await bcrypt.hash(this.password, 12);
 this.passwordConfirm = undefined;
next();
});

studentSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
}

const Student = mongoose.model('Student', studentSchema);

// this is going to allow us import into anothe file.
module.exports = Student;