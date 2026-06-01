# Maze Game (React + GraphQL)

A full-stack maze generation and solving application built with **React**, **TypeScript**, **GraphQL**, and **Express**.

The project allows users to:

- Generate random mazes
- Visualize the maze directly in the browser
- Solve the maze automatically
- Save and load mazes using GraphQL
- Interact with a custom maze data structure based on linked nodes

This project was created as an academic/full-stack programming exercise focused on:

- Graph theory and maze generation
- Recursive algorithms
- GraphQL APIs
- React state management
- Serialization of complex data structures

---

# Technologies Used

## Frontend

- React
- TypeScript
- Apollo Client
- GraphQL
- React Bootstrap
- Formik
- Yup

## Backend

- Node.js
- Express
- GraphQL
- graphql-http
- MongoDB / Mongoose

---

# Project Structure

```text
Maze React (GraphQL)
│
├── frontend/     # React frontend
└── server/       # Express + GraphQL backend
```

---

# Features

## Maze Generation

Users can generate mazes dynamically by selecting a dimension size.

The application builds the maze internally using a custom linked-node matrix structure.

## Maze Solving

The game can automatically solve the generated maze and display the correct path visually.

## Persistence

Users can:

- Save mazes
- Load previously saved mazes

Maze data is serialized using `flatted` to support circular references inside the node structure.

## GraphQL API

The frontend communicates with the backend entirely through GraphQL queries and mutations.

---

# Installation

## 1. Clone the Repository

```bash
git clone <repository-url>
cd "Maze React (GraphQL)"
```

---

# Backend Setup

## 2. Install Server Dependencies

```bash
cd server
npm install
```

## 3. Start the Backend Server

```bash
npm start
```

The backend server will run on:

```text
http://localhost:4000
```

The GraphQL endpoint is available at:

```text
http://localhost:4000/graphql
```

---

# Frontend Setup

## 4. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 5. Start the React Application

```bash
npm start
```

The frontend application will run on:

```text
http://localhost:3000
```

---

# Environment Variables

Create a `.env` file inside the `frontend` folder if needed.

Example:

```env
REACT_APP_GRAPHQL_URL=http://localhost:4000/graphql
```

---

# GraphQL Operations

The application uses GraphQL for:

- Maze generation
- Maze solving
- Saving mazes
- Loading mazes

Example operation types:

```graphql
query
mutation
```

---

# Architecture Overview

## Frontend

The React frontend:

- Sends GraphQL requests using Apollo Client
- Renders the maze visually
- Handles user interaction
- Manages form validation with Formik + Yup

## Backend

The Express backend:

- Exposes a GraphQL API
- Handles maze generation logic
- Stores maze data
- Serializes/deserializes recursive structures

---

# Algorithms

The maze system is based on:

- Recursive matrix construction
- Node adjacency references
- Randomized maze generation
- Pathfinding traversal

The internal maze structure uses connected nodes with references to:

- North
- South
- East
- West

This creates a graph-like representation of the maze.

---

# Screenshots

You can add screenshots here.

Example:

```md
![Maze Screenshot](./screenshots/maze.png)
```

---

# Future Improvements

Possible future improvements include:

- Player-controlled movement
- Difficulty modes
- Animated solving visualization
- Better mobile responsiveness
- Multiplayer or competitive modes
- Improved UI/UX
- Deployment support

---

# Learning Goals

This project helped reinforce concepts such as:

- Full-stack application development
- GraphQL integration
- Recursive algorithms
- Graph data structures
- React component architecture
- State management
- Backend API design

---

# License

This project is for educational and portfolio purposes.
