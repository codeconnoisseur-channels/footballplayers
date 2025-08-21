const PORT = 7171;
const express = require("express");
const router = require("./routes/playerRoutes");

const app = express();
app.use(express.json());
app.use(router);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
