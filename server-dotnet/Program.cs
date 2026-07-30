using Maze.Server.GraphQL;
using Maze.Server.Persistence;
using Maze.Server.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.Configure<MongoDbOptions>(builder.Configuration.GetSection(MongoDbOptions.SectionName));
builder.Services.AddSingleton<IMazeGenerator, MazeGenerator>();
builder.Services.AddSingleton<IFlattedSerializer, FlattedSerializer>();
builder.Services.AddSingleton<ISavedGameRepository, MongoSavedGameRepository>();
builder.Services.AddGraphQLServer().AddQueryType<Query>().AddMutationType<Mutation>();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();
app.MapGet("/", () => Results.Redirect("/graphql"));
app.MapGraphQL("/graphql");
app.Run();

public partial class Program;
