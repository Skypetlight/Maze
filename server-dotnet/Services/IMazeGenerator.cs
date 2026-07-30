using Maze.Server.Models;

namespace Maze.Server.Services;

public interface IMazeGenerator
{
    MazeMatrix Generate(int dimension);
}
