const express = require("express");
const path = require("path");

const app = express();

// Serve all static files including index.html
app.use(express.static(__dirname));

app.listen(5500, () => {
  console.log("Frontend running at http://localhost:5500");
});
