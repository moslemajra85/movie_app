import fs from "fs/promises";

// fs.readFile("file.txt", "utf-8")
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

async function getData(path) {
  try {
    const data = await fs.readFile(path, "utf-8");
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

getData("file.txt");
console.log("End");
