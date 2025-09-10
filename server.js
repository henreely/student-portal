//const = require('http');

//const server = http.createServer((req, res) => {
  //  res.end("Hello world!");
//});

//server.listen(4000, () => {
// console.log('Server is running on http://localhost:4000')
//});


const express = require ('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/student-routes');
const courseRoutes = require('./routes/course-routes');
const app = express();

const dotenv = require('dotenv');
dotenv.config();

const dbURI = process.env.MONGO_URI;

mongoose.connect(dbURI)
.then(() => console.log("Db Connected successfully..."))
.catch((err) => console.log("could not connect to the database successfully...",err));

//Middleware json
app.use(express.json());

//Endpoints
app.use('/api/auth', studentRoutes);
app.use('/api/course', courseRoutes)


//Port Number
const PORT = process.env.PORT
app.listen(PORT, () => console.log(`server running on port ${PORT}`));