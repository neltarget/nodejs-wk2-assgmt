const express = require("express");
const server = express();
const path = require("path");
const PORT = 3001;

// express static middleware
server.use(express.static(path.join(__dirname, "public")));

// home page controller
const homePageController = (req, res) => {
  const homePageFilePath = path.join(__dirname, "public", "index.html");
  res.sendFile(homePageFilePath);
};

// home route
server.get("/", homePageController);

// listen
server.listen(PORT, () => {
  console.log(`🖥️server ready on port ${PORT}`);
});
