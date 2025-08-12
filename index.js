require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { sequelize } = require("./models");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => res.send("Expense Tracker API"));

app.use("/users", require("./routes/users"));
app.use("/banks", require("./routes/banks"));
app.use("/transactions", require("./routes/transactions"));
app.use("/categories", require("./routes/categories"));
app.use("/cash-balance", require("./routes/cashbalance"));
app.use("/login", require("./routes/login"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to Neon database successfully!");
    console.log(`🚀 Server running on port ${PORT}`);
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
  }
});
