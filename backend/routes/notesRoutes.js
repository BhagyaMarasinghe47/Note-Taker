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

// All routes require authentication
router.use(protect);

// @route   GET /api/notes/search
router.get('/search', searchNotes);

// @route   POST /api/notes
// @route   GET /api/notes
router.route('/').post(createNote).get(getNotes);

// @route   GET /api/notes/:id
// @route   PUT /api/notes/:id
// @route   DELETE /api/notes/:id
router.route('/:id').get(getNoteById).put(updateNote).delete(deleteNote);

// @route   POST /api/notes/:id/collaborators
router.post('/:id/collaborators', addCollaborator);

module.exports = router;
