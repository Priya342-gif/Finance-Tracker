const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const auth = require("../middleware/authMiddleware");

// ADD EXPENSE
router.post("/", auth, async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    const expense = new Expense({
      userId: req.user.id,
      title,
      amount,
      category
    });

    await expense.save();
    res.send("Expense Added");

  } catch (err) {
    res.send(err.message);
  }
});


// GET ALL EXPENSES
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({
      userId: req.user.id
    });

    res.json(expenses);

  } catch (err) {
    res.send(err.message);
  }
});

module.exports = router;