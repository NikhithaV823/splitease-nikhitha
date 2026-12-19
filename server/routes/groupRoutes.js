
const express = require("express");
const mongoose = require("mongoose");

const Group = require("../models/Group");
const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all group routes
router.use(authMiddleware);

// GET ALL GROUPS BELONGING TO LOGGED-IN USER
router.get("/", async (req, res) => {
    try {
        const groups = await Group.find({
            owner: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json(groups);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch groups"
        });
    }
});


// CREATE A NEW GROUP
router.post("/", async (req, res) => {
    try {
        const { name, members } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Group name is required"
            });
        }

        if (!Array.isArray(members)) {
            return res.status(400).json({
                message: "Members must be provided as a list"
            });
        }

        const cleanedMembers = members.map(member =>
            typeof member === "string" ? member.trim() : ""
        );

        if (cleanedMembers.some(member => !member)) {
            return res.status(400).json({
                message: "Member names cannot be empty"
            });
        }

        if (cleanedMembers.length < 2 || cleanedMembers.length > 6) {
            return res.status(400).json({
                message: "A group must have between 2 and 6 members"
            });
        }

        const group = await Group.create({
            name: name.trim(),
            members: cleanedMembers,
            owner: req.user._id
        });

        res.status(201).json({
            message: "Group created successfully",
            group
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create group"
        });
    }
});


// DELETE A GROUP AND ITS EXPENSES
router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const group = await Group.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        await Expense.deleteMany({
            group: group._id
        });

        await Group.deleteOne({
            _id: group._id
        });

        res.status(200).json({
            message: "Group and its expenses deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete group"
        });
    }
});


// RENAME AN EXISTING GROUP
router.put("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Group name is required"
            });
        }

        const group = await Group.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        group.name = name.trim();
        await group.save();

        res.status(200).json({
            message: "Group renamed successfully",
            group
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to rename group"
        });
    }
});


// ADD A MEMBER TO AN EXISTING GROUP
router.post("/:id/members", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const { member } = req.body;

        if (typeof member !== "string" || !member.trim()) {
            return res.status(400).json({
                message: "Member name is required"
            });
        }

        const group = await Group.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        const cleanedName = member.trim();

        const alreadyExists = group.members.some(
            existingMember =>
                existingMember.toLowerCase() === cleanedName.toLowerCase()
        );

        if (alreadyExists) {
            return res.status(400).json({
                message: "This member already exists in the group"
            });
        }

        if (group.members.length >= 6) {
            return res.status(400).json({
                message: "A group cannot have more than 6 members"
            });
        }

        group.members.push(cleanedName);
        await group.save();

        res.status(200).json({
            message: "Member added successfully",
            group
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add member"
        });
    }
});


module.exports = router;
