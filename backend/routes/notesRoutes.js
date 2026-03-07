const express = require('express');
const router = express.Router();
const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  searchNotes,
  addCollaborator
} = require('../controllers/notesController');
const { protect } = require('../middleware/auth');

// @route   GET /api/notes/search
router.get('/search', protect, searchNotes);

// @route   POST /api/notes
router.post('/', protect, createNote);

// @route   GET /api/notes
router.get('/', protect, getNotes);

// @route   GET /api/notes/:id
router.get('/:id', protect, getNoteById);

// @route   PUT /api/notes/:id
router.put('/:id', protect, updateNote);

// @route   DELETE /api/notes/:id
router.delete('/:id', protect, deleteNote);

// @route   POST /api/notes/:id/collaborators
router.post('/:id/collaborators', protect, addCollaborator);

module.exports = router;
