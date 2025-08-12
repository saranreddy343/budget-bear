const express = require("express");
const router = express.Router();
const { User } = require("../models");

router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const users = await User.findAll({
    where: {
      email: req.query.email,
      password: req.query.password,
    },
  });
  res.json(users);
});

router.put("/:id", async (req, res) => {
  await User.update(req.body, { where: { id: req.params.id } });
  res.sendStatus(204);
});

router.post("/", async (req, res) => {
  await User.create(req.body);
  res.sendStatus(204);
});

router.delete("/:id", async (req, res) => {
  await User.destroy({ where: { id: req.params.id } });
  res.sendStatus(204);
});

module.exports = router;
