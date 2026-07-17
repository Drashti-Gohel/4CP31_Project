const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Subject = require("./models/Subject");
const subjects = require("./data/subjects");

dotenv.config();

async function insertSubjects() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Subject.insertMany(subjects);

    console.log("All subjects inserted successfully");

    mongoose.connection.close();
  } catch (error) {
    console.log(error.message);
  }
}

insertSubjects();