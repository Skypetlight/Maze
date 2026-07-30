using Maze.Server.Models;

namespace Maze.Server.Services;

public sealed class MazeGenerator : IMazeGenerator
{
    private const int CellSize = 50;

    public MazeMatrix Generate(int dimension)
    {
        if (dimension is < 2 or > 40)
            throw new ArgumentOutOfRangeException(nameof(dimension), "Maze dimension must be between 2 and 40.");

        var grid = BuildGrid(dimension);
        var start = grid[0, 0];
        var visited = new HashSet<MazeNode> { start };
        var route = new List<int>();
        var longestRoute = new List<int>();
        var farthest = start;

        Carve(start);
        farthest.IsFinal = true;
        foreach (var node in grid)
            node.Visited = false;

        return new MazeMatrix(dimension, start, longestRoute);

        void Carve(MazeNode current)
        {
            if (route.Count > longestRoute.Count)
            {
                farthest = current;
                longestRoute = [.. route];
            }

            var directions = Enum.GetValues<Direction>()
                .Where(direction => current.Neighbor(direction) is { } neighbor && !visited.Contains(neighbor))
                .OrderBy(_ => Random.Shared.Next())
                .ToArray();

            foreach (var direction in directions)
            {
                var next = current.Neighbor(direction)!;
                if (!visited.Add(next))
                    continue;

                current.Connections.Add((int)direction);
                next.Connections.Add((int)Opposite(direction));
                route.Add((int)direction);
                Carve(next);
                route.RemoveAt(route.Count - 1);
            }
        }
    }

    private static MazeNode[,] BuildGrid(int dimension)
    {
        var grid = new MazeNode[dimension, dimension];
        for (var row = 0; row < dimension; row++)
        for (var column = 0; column < dimension; column++)
            grid[row, column] = new MazeNode(CellSize, column * CellSize, row * CellSize);

        for (var row = 0; row < dimension; row++)
        for (var column = 0; column < dimension; column++)
        {
            var node = grid[row, column];
            node.North = row > 0 ? grid[row - 1, column] : null;
            node.East = column < dimension - 1 ? grid[row, column + 1] : null;
            node.South = row < dimension - 1 ? grid[row + 1, column] : null;
            node.West = column > 0 ? grid[row, column - 1] : null;
        }

        return grid;
    }

    private static Direction Opposite(Direction direction) => direction switch
    {
        Direction.North => Direction.South,
        Direction.East => Direction.West,
        Direction.South => Direction.North,
        Direction.West => Direction.East,
        _ => throw new ArgumentOutOfRangeException(nameof(direction))
    };
}
