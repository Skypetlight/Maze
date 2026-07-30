# Maze Generator and Solver

A full-stack maze generation, visualization, solving, and persistence application built with **React**, **TypeScript**, **GraphQL**, and **MongoDB**.

The repository contains two compatible backend implementations:

- An original **Node.js / Express** GraphQL server
- A newer **C# / ASP.NET Core / Hot Chocolate** GraphQL server

Both backends preserve the same GraphQL operations and maze serialization format, allowing the existing React frontend and previously saved maze records to work with either implementation.

## Features

- Generate randomized mazes of configurable dimensions
- Visualize mazes directly in the browser
- Automatically calculate and display a valid solution path
- Save generated mazes to MongoDB
- Load previously saved mazes
- Represent maze cells through a graph-like linked-node structure
- Serialize circular node references using the `flatted` format
- Run the application with either a Node.js or ASP.NET Core backend

## Technology Stack

### Frontend

- React
- TypeScript
- Apollo Client
- GraphQL
- React Bootstrap
- Formik
- Yup

### ASP.NET Core Backend

- C#
- .NET 10
- ASP.NET Core
- Hot Chocolate GraphQL
- MongoDB
- Dependency injection
- Configuration through `appsettings.json` and environment variables

### Original Node.js Backend

- Node.js
- Express
- GraphQL
- `graphql-http`
- MongoDB
- Mongoose

## Project Structure

```text
maze/
├── frontend/          # React and TypeScript frontend
├── server/            # Original Node.js and Express backend
├── server-dotnet/     # ASP.NET Core and Hot Chocolate backend
└── README.md
