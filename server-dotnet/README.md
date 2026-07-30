# Maze .NET Server

ASP.NET Core replacement for the original Express server. It keeps the existing
GraphQL operations and the `flatted` payload consumed by the React frontend.
The Node server remains available as a fallback.

## Requirements

- .NET 10 SDK
- MongoDB running at `mongodb://localhost:27017`

## Run locally

```powershell
cd server-dotnet
dotnet restore
dotnet run --project Maze.Server
```

The GraphQL endpoint and browser IDE are available at:

```text
http://localhost:8082/graphql
```

The existing frontend already points to this URL.

## Run with Docker

```powershell
cd server-dotnet
docker compose up --build
```

This starts both MongoDB and the .NET server. Start the React frontend
separately from `frontend` with `npm start`.

## Verify

```powershell
dotnet test
```

The tests cover:

- Supported dimension limits (`2` through `40`)
- A connected perfect maze with exactly `n² - 1` passages
- A solution path that reaches the final cell
- Circular-reference indices in the `flatted` output

## GraphQL compatibility

```graphql
query GenerateMaze($input: Int!) {
  generateMaze(dim: $input)
}

query Maze($input: String!) {
  maze(_id: $input) {
    _id
    maze
  }
}

mutation SaveMaze($input: SavedGameInput!) {
  saveMaze(input: $input) {
    _id
    maze
  }
}
```

Saved maze payloads are stored and returned without modification, so existing
records created by the Node server remain loadable.

## Configuration

Settings can be changed in `Maze.Server/appsettings.json` or through standard
ASP.NET Core environment variables:

```text
MongoDb__ConnectionString
MongoDb__DatabaseName
MongoDb__CollectionName
ASPNETCORE_URLS
```
