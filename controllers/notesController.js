const Note = require('../models/Note');

class NotesController {
    
    async createNote(req, res) {
        try {
            const note = new Note(req.body);
            const savedNote = await note.save();
            
            res.status(201).json({
                success: true,
                data: savedNote
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    
    async getAllNotes(req, res) {
        try {
            const { page = 1, limit = 10, category, priority, completed, search } = req.query;
            
            const filter = {};
            if (category) filter.category = category;
            if (priority) filter.priority = priority;
            if (typeof completed !== 'undefined') filter.isCompleted = completed === 'true';
            
            if (search) {
                filter.$or = [
                    { title: { $regex: search, $options: 'i' } },
                    { content: { $regex: search, $options: 'i' } }
                ];
            }
            
            const skip = (page - 1) * limit;
            
            const notes = await Note.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit));
            
            const total = await Note.countDocuments(filter);
            
            res.json({
                success: true,
                data: notes,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    pages: Math.ceil(total / limit)
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    
    async getNoteById(req, res) {
        try {
            const note = await Note.findById(req.params.id);
            
            if (!note) {
                return res.status(404).json({
                    success: false,
                    message: 'Note not found'
                });
            }
            
            res.json({
                success: true,
                data: note
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
    
    async updateNote(req, res) {
        try {
            const updatedNote = await Note.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );
            
            if (!updatedNote) {
                return res.status(404).json({
                    success: false,
                    message: 'Note not found'
                });
            }
            
            res.json({
                success: true,
                data: updatedNote
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
    
    async deleteNote(req, res) {
        try {
            const deletedNote = await Note.findByIdAndDelete(req.params.id);
            
            if (!deletedNote) {
                return res.status(404).json({
                    success: false,
                    message: 'Note not found'
                });
            }
            
            res.json({
                success: true,
                data: deletedNote
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new NotesController();