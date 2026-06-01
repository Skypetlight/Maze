const { buildSchema } = require("graphql");

const schema = buildSchema(`
    type SavedGame {
        _id: String!
        maze: String!
    }

    input SavedGameInput {
        _id: String!
        maze: String!
    }
    
    type Query {
        generateMaze(dim: Int!): String
        maze(_id: String!): SavedGame
    }
    
    type Mutation {
        saveMaze(input: SavedGameInput!): SavedGame
    }
`);

module.exports = schema;