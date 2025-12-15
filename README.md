# Notes CRUD API

Simple notes app with Node.js and MongoDB for Chapter 10 assignment.

## What it does

Basic CRUD operations for managing notes:
- Create new notes
- View all notes
- Update existing notes
- Delete notes

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on your computer

3. Start the server:
```bash
npm start
```

Server runs on http://localhost:3000

## API Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/` | Shows API info |
| GET | `/api/notes` | Gets all notes |
| POST | `/api/notes` | Creates a note |
| GET | `/api/notes/:id` | Gets one note |
| PUT | `/api/notes/:id` | Updates a note |
| DELETE | `/api/notes/:id` | Deletes a note |

## Testing

### Create a note:
```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Note","content":"This is a test"}'
```

### Get all notes:
```bash
curl http://localhost:3000/api/notes
```

## Note Structure

```json
{
  "title": "Note title (required)",
  "content": "Note content (required)", 
  "category": "personal/work/study/other",
  "priority": "low/medium/high",
  "tags": ["tag1", "tag2"],
  "isCompleted": true/false
}
```

## Built with

- Node.js
- Express
- MongoDB
- Mongoose