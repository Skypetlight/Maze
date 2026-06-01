const { generateMaze } = require("../../services/MazeService");
const mongoose = require("mongoose");

mongoose.connect('mongodb://localhost/maze');
const SavedGame = require("../../models/Maze");

const root = {

    //Queries
    generateMaze({ dim }) {
        return generateMaze(dim);
    },

    async maze({ _id }) {
        return SavedGame.findById(_id).exec().catch(error => console.error(error));
    },

    //Mutations
    async saveMaze({ input }) {
        return new SavedGame({ _id: input._id, maze: input.maze }).save().catch(error => console.error(error));
    }
    
}

module.exports = root;