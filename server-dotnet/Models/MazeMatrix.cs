namespace Maze.Server.Models;

public sealed record MazeMatrix(int Dimension, MazeNode Control, IReadOnlyList<int> Solution);
