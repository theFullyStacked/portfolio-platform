# PORTFOLIO — Project Showcase Platform
A web application for a creative agency to display and manage their past and present projects.

## Features
- Browse projects on the home page
- View project details on a separate page
- Search projects by title
- Add new projects using a form
- Delete projects from the list

## Technologies
- React
- React Router DOM
- JavaScript 
- CSS
- JSON Server
- Vite

## Setup
1. Clone the repository:
```bash
   git clone <repo-url>
```
2. Navigate inside the repository:
```bash
   cd portfolio-platform
```

3. Install dependencies:
```bash
   npm install
```

4. Install JSON Server globally (if not already installed):
```bash
   npm install -g json-server
```

## How To Run
You need two terminals open at the same time.

**Terminal 1**
- Start the JSON Server:
```bash
    npx json-server --watch db.json --port 3000
```

**Terminal 2**
- Start the React app:
```bash
    npm run dev
```

Then open your browser at `http://localhost:5173`.

## Future Improvements
- Edit existing projects
- Image upload instead of using URLs
- Page animations