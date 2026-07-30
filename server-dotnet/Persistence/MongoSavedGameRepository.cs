using Maze.Server.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

namespace Maze.Server.Persistence;

public sealed class MongoSavedGameRepository : ISavedGameRepository
{
    private readonly IMongoCollection<SavedGame> _collection;

    public MongoSavedGameRepository(IOptions<MongoDbOptions> options)
    {
        var settings = options.Value;
        _collection = new MongoClient(settings.ConnectionString)
            .GetDatabase(settings.DatabaseName)
            .GetCollection<SavedGame>(settings.CollectionName);
    }

    public async Task<SavedGame?> FindAsync(string id, CancellationToken cancellationToken) =>
        await _collection.Find(game => game.Id == id).FirstOrDefaultAsync(cancellationToken);

    public async Task<SavedGame> SaveAsync(SavedGame game, CancellationToken cancellationToken)
    {
        await _collection.ReplaceOneAsync(
            saved => saved.Id == game.Id,
            game,
            new ReplaceOptions { IsUpsert = true },
            cancellationToken);
        return game;
    }
}
