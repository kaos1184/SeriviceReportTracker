const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Service Report Tracker API is running");
});

app.get("/api/reports", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Broken kiosk screen",
      status: "Open",
      priority: "High",
    },
    {
      id: 2,
      title: "Station lights flickering",
      status: "In Progress",
      priority: "Medium",
    },
  ]);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});