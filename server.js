import express from "express";
import fs from "fs";

const app = express();

app.get("/data.json", (req, res) => {
  const file = fs.readFileSync("./data.json", "utf-8");
  res.setHeader("Content-Type", "application/json");
  res.send(file);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("running"));