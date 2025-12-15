require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dbConnection = require('./database/connection');
const notesRoutes = require('./routes/notes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'Notes API',
        endpoints: {
            'GET /api/notes': 'Get all notes',
            'POST /api/notes': 'Create a new note',
            'GET /api/notes/:id': 'Get note by ID',
            'PUT /api/notes/:id': 'Update note',
            'DELETE /api/notes/:id': 'Delete note'
        }
    });
});

app.use('/api/notes', notesRoutes);
app.use(notFound);
app.use(errorHandler);

// Start server
const startServer = async () => {
    try {
        await dbConnection.connect(process.env.MONGODB_URI);
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();