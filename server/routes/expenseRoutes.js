const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");
const Person = require("../models/Person");

// GET all expenses (newest first)
router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find()
            .populate("paidBy")
            .sort({ date: -1 });

        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST add an expense
router.post("/", async (req, res) => {
    try {
        const { description, amount, paidBy } = req.body;

        if (!description || !description.trim()) {
            return res.status(400).json({
                message: "Description is required"
            });
        }

        if (amount === undefined || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than 0"
            });
        }

        const person = await Person.findById(paidBy);

        if (!person) {
            return res.status(400).json({
                message: "Invalid person"
            });
        }

        const newExpense = new Expense({
            description,
            amount: Number(amount),
            paidBy
        });

        await newExpense.save();

        const savedExpense = await newExpense.populate("paidBy");

        res.status(201).json(savedExpense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT edit an expense
router.put("/:id", async (req, res) => {
    try {
        const { description, amount, paidBy } = req.body;

        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        if (description !== undefined) {
            if (!description.trim()) {
                return res.status(400).json({
                    message: "Description cannot be empty"
                });
            }
            expense.description = description;
        }

        if (amount !== undefined) {
            if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
                return res.status(400).json({
                    message: "Amount must be greater than 0"
                });
            }
            expense.amount = Number(amount);
        }

        if (paidBy !== undefined) {
            const person = await Person.findById(paidBy);

            if (!person) {
                return res.status(400).json({
                    message: "Invalid person"
                });
            }
            expense.paidBy = paidBy;
        }

        await expense.save();

        const updatedExpense = await expense.populate("paidBy");

        res.status(200).json(updatedExpense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE an expense
router.delete("/:id", async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;