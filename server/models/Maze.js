const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const savedGameSchema = new Schema({
    _id: String,
    maze: String
});

module.exports = mongoose.model('SavedGame', savedGameSchema);