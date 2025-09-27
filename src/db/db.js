const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MongoDB connected")
    }).catch((err)=>{
        console.log(err, "Failed to connect to MongoDB")
    })

}

module.exports = connectDB;