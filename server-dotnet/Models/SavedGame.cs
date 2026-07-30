using HotChocolate;
using MongoDB.Bson.Serialization.Attributes;

namespace Maze.Server.Models;

public sealed class SavedGame
{
    [BsonId]
    [GraphQLName("_id")]
    public required string Id { get; init; }

    [BsonElement("maze")]
    public required string Maze { get; init; }
}
