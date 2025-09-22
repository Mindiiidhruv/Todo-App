require("dotenv").config();
const express = require("express");
const ConnectDB = require("./config/db");

const app = express();
app.use(express.json());

// Fix this path - it should probably be:
app.use("/api/lists", require("./routes/listRoute")); // or "../routes/listRoute"

ConnectDB().then(() => {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server Running on port ${PORT}`));
});
