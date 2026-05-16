const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://amishasshetty776_db_user:Ammu1234@cluster0.nmc8lz.mongodb.net/online-exam?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log(`MongoDB Connected: ${conn.connection.host} ✅`);
  } catch (error) {
    console.error("DB Connection Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;