const express = require("express");
const router = express.Router();
const { Transaction, sequelize } = require("../models");

router.post("/", async (req, res) => {
  const txn = await Transaction.create(req.body);
  res.json(txn);
});

router.get("/", async (req, res) => {
  const txns = await Transaction.findAll();
  res.json(txns);
});

router.get("/:userId", async (req, res) => {
  try {
    const results = await sequelize.query(
      `SELECT categories."categoryName",categories."categoryIcon",SUM(transactions."transactionAmount") as amount
          FROM transactions
          LEFT JOIN categories
          ON transactions."categoryId" = categories.id
          WHERE transactions."userId" =${req.params.userId}  GROUP BY transactions."categoryId",categories."id"`,
      {
        type: sequelize.QueryTypes.SELECT,
      }
    );
    const txns = await Transaction.findAll({
      where: { userId: req.params.userId },
      limit: 20,
    });

    res.status(200).json({
      success: true,
      message: "Grouped transactions by category fetched successfully",
      data: { categoriesData: results, trasactionData: txns },
    });
  } catch (error) {
    console.error("Raw query error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

router.put("/:id", async (req, res) => {
  await Transaction.update(req.body, { where: { id: req.params.id } });
  res.sendStatus(204);
});

router.delete("/:id", async (req, res) => {
  await Transaction.destroy({ where: { id: req.params.id } });
  res.sendStatus(204);
});

module.exports = router;
