# Personal Portfolio Website (Full-Stack)

A full-stack personal portfolio website built with:

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express.js
- Database: MongoDB (via Mongoose)

## Features

- Responsive portfolio UI
- Dynamic project listing fetched from backend API
- Skills and about sections
- REST API for project data
- MongoDB persistence for project details

## Project Structure

- `src/server.js` - Express server and API routes
- `src/models/Project.js` - Project schema/model
- `src/data/seedProjects.js` - Default project data
- `public/` - Frontend files (`index.html`, `styles.css`, `script.js`)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create environment file:

   - Copy `.env.example` to `.env`
   - Set `MONGODB_URI` and optional `PORT`

3. Start MongoDB locally (or use a cloud MongoDB URI).

4. Run the app:

   ```bash
   npm start
   ```

5. Open in browser:

   - `http://localhost:5000` (or your configured port)

## API

- `GET /api/health` - Health check
- `GET /api/projects` - List all projects
- `POST /api/projects` - Add a project

## Deployment

### Vercel / Render / Railway / Heroku-like platforms

- Set environment variables:
  - `MONGODB_URI`
  - `PORT` (optional on many platforms)
- Start command: `npm start`

For static-only deployment (Netlify), deploy frontend separately and host API elsewhere.
