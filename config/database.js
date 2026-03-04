import mongoose from "mongoose";


async function ConnectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://moslem2020:123moslem@cluster0.6hprc.mongodb.net/",
    );
    console.log("Successfully Connected To MonGODB...".bgGreen.white.bold);
  } catch (error) {
    console.log("Could Not Connect To MongoDB...".bgRed.white.bold);
  }
}

export default ConnectDB;
