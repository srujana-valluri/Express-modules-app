// Import required modules
const express = require("express");
const os = require("os");
const dns = require("dns");
const readFileContent = require("./read"); // Import custom module

const app = express();
const PORT = 3000;

// -------- Root Route --------
app.get("/", (req, res) => {
  res.send(`
    <h2>Welcome to Express Modules App!</h2>
    <p>Available Routes:</p>
    <ul>
      <li>/test</li>
      <li>/readfile</li>
      <li>/systemdetails</li>
      <li>/getip</li>
    </ul>
  `);
});

// -------- Test Route --------
app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

// -------- Read File Route --------
app.get("/readfile", (req, res) => {
  const content = readFileContent();
  res.send(content);
});

// -------- System Details Route --------
app.get("/systemdetails", (req, res) => {
  const systemDetails = {
    platform: os.platform(),
    totalMemory: (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB",
    freeMemory: (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + " GB",
    cpuModel: os.cpus()[0].model,
    cpuCores: os.cpus().length
  };
  res.json(systemDetails);
});

// -------- Get IP Route --------
app.get("/getip", (req, res) => {
  const hostname = "masaischool.com";

  dns.lookup(hostname, { all: true }, (err, addresses) => {
    if (err) {
      return res.send("Error fetching IP: " + err.message);
    }
    res.json({
      hostname: hostname,
      addresses: addresses
    });
  });
});

// -------- Start Server --------
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
