const Note = require('../models/Note');

// @desc    Create new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ message: 'Please add title and content' });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user._id
    });

    return res.status(201).json(note);
  } catch (error) {
    console.error('Error in createNote:', error);
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get all notes for logged in user
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
  try {
    // Get notes where user is owner or collaborator
    const notes = await Note.find({
      $or: [
        { owner: req.user._id },
        { collaborators: req.user._id }
      ]
    })
      .populate('owner', 'name email')
      .populate('collaborators', 'name email')
      .sort({ updatedAt: -1 });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Private
const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('collaborators', 'name email');

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Check if user is owner or collaborator
    const isOwner = note.owner._id.toString() === req.user._id.toString();
    const isCollaborator = note.collaborators.some(
      collab => collab._id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({ message: 'Not authorized to access this note' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Check if user is owner or collaborator
    const isOwner = note.owner.toString() === req.user._id.toString();
    const isCollaborator = note.collaborators.some(
      collab => collab.toString() === req.user._id.toString()
    );

    if (!isOwner && !isCollaborator) {
      return res.status(403).json({ message: 'Not authorized to update this note' });
    }

    const { title, content } = req.body;

    if (title) note.title = title;
    if (content) note.content = content;

    const updatedNote = await note.save();

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Only owner can delete
    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this note' });
    }

    await note.deleteOne();

    res.json({ message: 'Note removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search notes
// @route   GET /api/notes/search?q=keyword
// @access  Private
const searchNotes = async (req, res) => {
  try {
    const keyword = req.query.q;

    if (!keyword) {
      return res.status(400).json({ message: 'Please provide a search query' });
    }

    // Search notes using text index
    const notes = await Note.find({
      $and: [
        {
          $or: [
            { owner: req.user._id },
            { collaborators: req.user._id }
          ]
        },
        { $text: { $search: keyword } }
      ]
    })
      .populate('owner', 'name email')
      .populate('collaborators', 'name email')
      .sort({ score: { $meta: 'textScore' } });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add collaborator to note
// @route   POST /api/notes/:id/collaborators
// @access  Private
const addCollaborator = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Please provide collaborator email' });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Only owner can add collaborators
    if (note.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only owner can add collaborators' });
    }

    // Find user by email
    const User = require('../models/User');
    const collaborator = await User.findOne({ email });

    if (!collaborator) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already a collaborator
    if (note.collaborators.includes(collaborator._id)) {
      return res.status(400).json({ message: 'User is already a collaborator' });
    }

    // Can't add owner as collaborator
    if (collaborator._id.toString() === note.owner.toString()) {
      return res.status(400).json({ message: 'Owner cannot be added as collaborator' });
    }

    note.collaborators.push(collaborator._id);
    await note.save();

    const updatedNote = await Note.findById(note._id)
      .populate('owner', 'name email')
      .populate('collaborators', 'name email');

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  searchNotes,
  addCollaborator
};
