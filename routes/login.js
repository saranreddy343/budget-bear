const express = require("express");
const router = express.Router();
const { User } = require("../models");

router.get("/", async (req, res) => {
  try {
    const users = await User.findAll({
      where: {
        email: req.query.email,
        password: req.query.password,
      },
    });
    console.log("usrs->", users);
    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: users,
    });
  } catch (err) {
    console.error(err);
  }
});

module.exports = router;
