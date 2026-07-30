using System.Runtime.CompilerServices;
using System.Text.Json;
using System.Text.Json.Nodes;
using Maze.Server.Models;

namespace Maze.Server.Services;

public sealed class FlattedSerializer : IFlattedSerializer
{
    public string Serialize(MazeMatrix maze)
    {
        var entries = new List<object>();
        var indexes = new Dictionary<object, int>(ReferenceEqualityComparer.Instance);

        string Reference(object value)
        {
            if (!indexes.TryGetValue(value, out var index))
            {
                index = entries.Count;
                indexes.Add(value, index);
                entries.Add(value);
            }
            return index.ToString();
        }

        Reference(maze);
        var output = new JsonArray();
        for (var index = 0; index < entries.Count; index++)
            output.Add(Convert(entries[index]));

        return output.ToJsonString(new JsonSerializerOptions { WriteIndented = false });

        JsonNode? Convert(object? value) => value switch
        {
            null => null,
            MazeMatrix matrix => new JsonObject
            {
                ["control"] = Reference(matrix.Control),
                ["solucion"] = Reference(matrix.Solution),
                ["dimension"] = matrix.Dimension
            },
            MazeNode node => new JsonObject
            {
                ["visitado"] = node.Visited,
                ["nodoFinal"] = node.IsFinal,
                ["tamanyo"] = node.Size,
                ["ejeX"] = node.X,
                ["ejeY"] = node.Y,
                ["conexiones"] = Reference(node.Connections),
                ["norte"] = node.North is null ? null : Reference(node.North),
                ["este"] = node.East is null ? null : Reference(node.East),
                ["sur"] = node.South is null ? null : Reference(node.South),
                ["oeste"] = node.West is null ? null : Reference(node.West)
            },
            IReadOnlyList<int> numbers => NumberArray(numbers),
            IEnumerable<int> numbers => NumberArray(numbers),
            _ => throw new NotSupportedException($"Cannot serialize {value.GetType().Name}.")
        };
    }

    private static JsonArray NumberArray(IEnumerable<int> values) =>
        new(values.Select(value => (JsonNode?)JsonValue.Create(value)).ToArray());

    private sealed class ReferenceEqualityComparer : IEqualityComparer<object>
    {
        public static ReferenceEqualityComparer Instance { get; } = new();
        public new bool Equals(object? x, object? y) => ReferenceEquals(x, y);
        public int GetHashCode(object obj) => RuntimeHelpers.GetHashCode(obj);
    }
}
