
const express = require("express");
const mongoose = require("mongoose");

const Expense = require("../models/Expense");
const Group = require("../models/Group");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router({ mergeParams: true });

// Protect all expense routes
router.use(authMiddleware);

// Check whether the logged-in user owns the group
const getOwnedGroup = async (groupId, userId) => {
    if (!mongoose.isValidObjectId(groupId)) {
        return null;
    }

    return await Group.findOne({
        _id: groupId,
        owner: userId
    });
};


// GET ALL EXPENSES OF A GROUP
router.get("/", async (req, res) => {
    try {
        const group = await getOwnedGroup(
            req.params.id,
            req.user._id
        );

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const expenses = await Expense.find({
            group: group._id
        }).sort({ date: -1 });

        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch expenses"
        });
    }
});


// ADD EXPENSE TO A GROUP
router.post("/", async (req, res) => {
    try {
        const group = await getOwnedGroup(
            req.params.id,
            req.user._id
        );

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const { description, amount, paidBy, date } = req.body;

        if (
            typeof description !== "string" ||
            !description.trim()
        ) {
            return res.status(400).json({
                message: "Expense description is required"
            });
        }

        if (
            amount === undefined ||
            amount === null ||
            amount === "" ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            return res.status(400).json({
                message: "Amount must be greater than 0"
            });
        }

        if (
            typeof paidBy !== "string" ||
            !paidBy.trim()
        ) {
            return res.status(400).json({
                message: "Please select who paid"
            });
        }

        const memberExists = group.members.some(
            member => member.toLowerCase() === paidBy.trim().toLowerCase()
        );

        if (!memberExists) {
            return res.status(400).json({
                message: "Payer must be a member of this group"
            });
        }

        const expenseData = {
            description: description.trim(),
            amount: Number(amount),
            paidBy: group.members.find(
                member => member.toLowerCase() === paidBy.trim().toLowerCase()
            ),
            group: group._id
        };

        if (date !== undefined) {
            const parsedDate = new Date(date);

            if (Number.isNaN(parsedDate.getTime())) {
                return res.status(400).json({
                    message: "Invalid expense date"
                });
            }

            expenseData.date = parsedDate;
        }

        const expense = await Expense.create(expenseData);

        res.status(201).json({
            message: "Expense added successfully",
            expense
        });

        } catch (error) {
            console.error("Add expense error:", error);

            res.status(500).json({
                message: "Failed to add expense",
                error: error.message
            });
        }
});


// EDIT AN EXPENSE
router.put("/:expenseId", async (req, res) => {
    try {
        const group = await getOwnedGroup(
            req.params.id,
            req.user._id
        );

        if (!group || !mongoose.isValidObjectId(req.params.expenseId)) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        const expense = await Expense.findOne({
            _id: req.params.expenseId,
            group: group._id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        const { description, amount, paidBy, date } = req.body;

        if (description !== undefined) {
            if (
                typeof description !== "string" ||
                !description.trim()
            ) {
                return res.status(400).json({
                    message: "Expense description cannot be empty"
                });
            }

            expense.description = description.trim();
        }

        if (amount !== undefined) {
            if (
                amount === null ||
                amount === "" ||
                !Number.isFinite(Number(amount)) ||
                Number(amount) <= 0
            ) {
                return res.status(400).json({
                    message: "Amount must be greater than 0"
                });
            }

            expense.amount = Number(amount);
        }

        if (paidBy !== undefined) {
            if (typeof paidBy !== "string" || !paidBy.trim()) {
                return res.status(400).json({
                    message: "Please select who paid"
                });
            }

            const matchingMember = group.members.find(
                member => member.toLowerCase() === paidBy.trim().toLowerCase()
            );

            if (!matchingMember) {
                return res.status(400).json({
                    message: "Payer must be a member of this group"
                });
            }

            expense.paidBy = matchingMember;
        }

        if (date !== undefined) {
            const parsedDate = new Date(date);

            if (Number.isNaN(parsedDate.getTime())) {
                return res.status(400).json({
                    message: "Invalid expense date"
                });
            }

            expense.date = parsedDate;
        }

        await expense.save();

        res.status(200).json({
            message: "Expense updated successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update expense"
        });
    }
});


// DELETE AN EXPENSE
router.delete("/:expenseId", async (req, res) => {
    try {
        const group = await getOwnedGroup(
            req.params.id,
            req.user._id
        );

        if (!group || !mongoose.isValidObjectId(req.params.expenseId)) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        const expense = await Expense.findOneAndDelete({
            _id: req.params.expenseId,
            group: group._id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete expense"
        });
    }
});

module.exports = router;
