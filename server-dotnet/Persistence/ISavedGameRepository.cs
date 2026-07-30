using Maze.Server.Models;

namespace Maze.Server.Persistence;

public interface ISavedGameRepository
{
    Task<SavedGame?> FindAsync(string id, CancellationToken cancellationToken);
    Task<SavedGame> SaveAsync(SavedGame game, CancellationToken cancellationToken);
}
