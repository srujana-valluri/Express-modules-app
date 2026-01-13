const fs = require("fs");
const path = require("path");

// Function to read Data.txt
function readFileContent() {
  const filePath = path.join(__dirname, "Data.txt");
  try {
    const data = fs.readFileSync(filePath, "utf-8"); // Read file
    return data;
  } catch (err) {
    return "Error reading file: " + err.message; // Handle error
  }
}

module.exports = readFileContent;
