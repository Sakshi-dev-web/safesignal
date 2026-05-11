const express = require("express");
const router = express.Router();

const User = require("../models/User");
const SOSLog = require("../models/SOSLog");

router.post("/register", async (req, res) => {

    try {

        const newUser = new User(req.body);

        await newUser.save();

        res.status(201).json({
            message: "User Registered Successfully",
            user: newUser
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});
router.get("/", async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});
router.post("/sos/:id", async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        user.sosCount += 1;

        await user.save();

        const newLog = new SOSLog({

            userId: user._id,

            location: {

                latitude: req.body.latitude || "",

                longitude: req.body.longitude || ""

            }

        });

        await newLog.save();

        res.status(200).json({

            message: "SOS Triggered Successfully",

            sosCount: user.sosCount,

            sosLog: newLog

        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});
router.get("/sos/history", async (req, res) => {

    try {

        const logs = await SOSLog.find().populate("userId");

        res.status(200).json(logs);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});
module.exports = router;