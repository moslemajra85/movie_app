import mongoose from "mongoose";
import colors from "colors";

async function ConnectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://moslem2020:123moslem@cluster0.6hprc.mongodb.net/school_db",
    );
    console.log("Successfully Connected To MonGODB...".bgGreen.white.bold);
  } catch (error) {
    console.log("Could Not Connect To MongoDB...".bgRed.white.bold);
  }
}

export default ConnectDB;
