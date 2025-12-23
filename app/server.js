const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    app: "hill-app-k8",
    status: "running",
    hostname: require("os").hostname()
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
