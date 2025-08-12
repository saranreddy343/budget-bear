const express = require("express");
const router = express.Router();
const { CashBalance } = require("../models");

router.post("/", async (req, res) => {
  const isUserAlreadyExits = await CashBalance.findAll({
    where: {
      userId: req.body.userId,
    },
  });
  if (isUserAlreadyExits) {
    return res.status(400).json({ error: "userId is already exists" });
  }
  const balance = await CashBalance.create(req.body);
  res.json(balance);
});

router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;
  if (!userId) {
    return res.status(400).json({ error: "userId is required" });
  }
  const balances = await CashBalance.findAll({
    where: {
      userId,
    },
  });
  res.json(balances);
});

router.put("/:userId", async (req, res) => {
  await CashBalance.update(req.body, { where: { userId: req.params.userId } });
  res.status(200).json({
    success: true,
    message: "Amount updated successfully",
  });
});

router.delete("/:id", async (req, res) => {
  await CashBalance.destroy({ where: { id: req.params.id } });
  res.status(200).json({
    success: true,
    message: "Amount deleted successfully",
  });
});

module.exports = router;
