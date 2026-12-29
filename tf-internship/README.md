# TF — Internship Assignment 1

TF is a small task board made with React 18, TypeScript and Vite. It lets a user keep a list of tasks, mark work as complete, and make quick edits without leaving the board.

## Assignment requirements covered

1. **Project setup:** Vite + React 18 + TypeScript (React is pinned to 18.3.1).
2. **Components with typed props:** `Header`, `TaskBoard`, `TaskList`, `TaskCard` and `AddTaskForm` each have a clear responsibility and TypeScript prop types.
3. **Task actions:** Add, complete/uncomplete, delete and rename tasks. State changes use functional updates and immutable array operations.
4. **Filters and count:** All, Active and Completed filters, plus a count of open tasks in the header.
5. **Persistence:** A reusable `useLocalStorage` hook saves the task list in the browser and restores it after refresh.
6. **Stretch work:** Click a task title to edit it, press Enter to save or Escape to cancel, and show a helpful empty state when a filter has no results.

## Run the project

You need Node.js 18.18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    AddTaskForm.tsx
    Header.tsx
    TaskBoard.tsx
    TaskCard.tsx
    TaskList.tsx
  hooks/
    useLocalStorage.ts
  App.tsx
  main.tsx
  styles.css
  types.ts
```

## GitHub submission

Create an empty repository on GitHub, then run these commands from this project folder (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Build TF internship assignment"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Before you submit

- Run the app and test adding, editing, completing and deleting tasks.
- Refresh the browser to check that tasks are still there.
- Try each filter and check the empty state.
- Take two genuine screenshots of your running app: one showing the task board, and another showing a filter or edit interaction.
- Add your own name and internship details to the repository description if your mentor expects them.

The starter tasks are sample content. You can delete them and add tasks from your own internship work.
