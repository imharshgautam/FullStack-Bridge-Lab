# Student Result Manager

A beginner-friendly React CRUD application using `useState`, Fetch API, and JSON Server.

## Requirements
- Node.js and npm installed

## Run the project

1. Extract the ZIP and open the `student-result-app` folder in VS Code.
2. Open the terminal in that folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start both React and JSON Server together:

   ```bash
   npm run dev
   ```

5. Open the URL shown by React (usually http://localhost:3000).

JSON Server runs at `http://localhost:3001` and exposes the `/students` endpoint.

## Alternative: run servers separately

Terminal 1:
```bash
npm run server
```

Terminal 2:
```bash
npm start
```

## Features
- Load students (GET)
- Add student (POST)
- Edit student (PUT)
- Delete student (DELETE)
- View student details
- Manual data loading; no `useEffect`
- Form validation using required fields and marks range

## Notes
- Sample student records are already included in `db.json`.
- After adding, editing, or deleting, click **Load Students** to refresh the list, as required by the assignment.
- If port 3000 or 3001 is already in use, stop the other process or change the port in the scripts/API URL.
