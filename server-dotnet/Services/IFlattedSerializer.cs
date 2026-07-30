using Maze.Server.Models;

namespace Maze.Server.Services;

public interface IFlattedSerializer
{
    string Serialize(MazeMatrix maze);
}
