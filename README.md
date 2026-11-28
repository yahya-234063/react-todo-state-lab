# React Todo State Lab

A React to-do list application built for educational purposes, focused on practicing CRUD operations and multiple state-management patterns.

## Overview

React Todo State Lab is a task management application that supports creating, reading, updating, and deleting to-do items (CRUD). It was developed as part of an educational learning project to practice React development and understand different state-management concepts in a single application.

> **Note:** This project was built as a learning exercise based on educational content from the Tarmeez channel. The goal is to demonstrate practical React concepts, not to present a production-ready product.

## Technologies Used

| Technology        | Role                                                                                                 |
| :---------------- | :--------------------------------------------------------------------------------------------------- |
| React.js          | Core UI library for building the interface                                                           |
| React Hooks       | Local state and component logic (`useState`, `useReducer`, `useContext`, `useMemo` where applicable) |
| Context API       | Sharing state across components without prop drilling (`TodosContexts.js`, `SnackContext.js`)        |
| Reducers          | Structured state updates for to-do items (`TodosReducer.js`)                                         |
| Material UI (MUI) | UI components and feedback elements, including the snackbar notification                             |

> **Note:** Redux and React Router are not listed here because they are not represented in the provided `src/` structure. Add them only if they are confirmed in `package.json` and the source code.

## Key Concepts Practiced

- Building a component-based UI with React.
- Managing local component state with React Hooks.
- Using `useReducer` and a dedicated reducer file (`TodosReducer.js`) for predictable to-do state updates.
- Sharing state through the Context API using `TodosContexts.js` and `SnackContext.js`.
- Building reusable UI components with Material UI.
- Displaying user feedback through a snackbar component (`MySnackBar.js`).
- Implementing CRUD operations across `Todo.js` and `TodoList.js`.

## Screenshots

### Main to-do list

![Main to-do list](docs/screenshots/main-list.png)

### Add or edit a task

![Add or edit a task](docs/screenshots/add-edit.png)

### Snackbar feedback

![Snackbar feedback](docs/screenshots/snackbar.png)

### Uncompleted tasks

![Uncompleted tasks](docs/screenshots/uncompleted-tasks.png)

## Getting Started

### Prerequisites

- Node.js and npm installed. Check `package.json` for the exact versions and scripts used by the project.

### Installation

```bash
# Clone the repository
git clone https://github.com/yahya-234063/react-todo-state-lab.git

# Navigate into the project directory
cd react-todo-state-lab

# Install dependencies
npm install
```
