const mongoose = require("mongoose");

const sosLogSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    triggeredAt: {
        type: Date,
        default: Date.now
    },

    location: {

        latitude: String,

        longitude: String

    }

});

module.exports = mongoose.model("SOSLog", sosLogSchema);