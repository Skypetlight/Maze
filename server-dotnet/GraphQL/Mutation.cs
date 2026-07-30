using HotChocolate;
using Maze.Server.Models;
using Maze.Server.Persistence;

namespace Maze.Server.GraphQL;

public sealed class Mutation
{
    public Task<SavedGame> SaveMaze(
        SavedGameInput input,
        [Service] ISavedGameRepository repository,
        CancellationToken cancellationToken) =>
        repository.SaveAsync(
            new SavedGame { Id = input.Id, Maze = input.Maze },
            cancellationToken);
}

public sealed class SavedGameInput
{
    [GraphQLName("_id")]
    public required string Id { get; init; }
    public required string Maze { get; init; }
}
