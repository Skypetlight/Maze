using HotChocolate;
using Maze.Server.Models;
using Maze.Server.Persistence;
using Maze.Server.Services;

namespace Maze.Server.GraphQL;

public sealed class Query
{
    public string GenerateMaze(
        int dim,
        [Service] IMazeGenerator generator,
        [Service] IFlattedSerializer serializer) =>
        serializer.Serialize(generator.Generate(dim));

    public Task<SavedGame?> Maze(
        [GraphQLName("_id")] string id,
        [Service] ISavedGameRepository repository,
        CancellationToken cancellationToken) =>
        repository.FindAsync(id, cancellationToken);
}
