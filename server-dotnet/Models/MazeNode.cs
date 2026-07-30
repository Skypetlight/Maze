namespace Maze.Server.Models;

public sealed class MazeNode(int size, int x, int y)
{
    public bool Visited { get; set; }
    public bool IsFinal { get; set; }
    public int Size { get; } = size;
    public int X { get; } = x;
    public int Y { get; } = y;
    public List<int> Connections { get; } = [];
    public MazeNode? North { get; set; }
    public MazeNode? East { get; set; }
    public MazeNode? South { get; set; }
    public MazeNode? West { get; set; }

    public MazeNode? Neighbor(Direction direction) => direction switch
    {
        Direction.North => North,
        Direction.East => East,
        Direction.South => South,
        Direction.West => West,
        _ => null
    };
}
