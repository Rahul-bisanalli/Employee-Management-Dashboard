require("dotenv").config({ override: true });

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 4001;

connectDB();

app.listen(PORT, () => {
  console.log(`Auth service running on port ${PORT}`);
});
