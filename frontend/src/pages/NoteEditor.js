import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import Navbar from '../components/Navbar';
import { getNoteById, createNote, updateNote, addCollaborator, deleteNote } from '../services/notesService';

const NoteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNewNote = id === 'new';

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [collaboratorEmail, setCollaboratorEmail] = useState('');
  const [collaborators, setCollaborators] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!isNewNote) {
      fetchNote();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchNote = async () => {
    try {
      setLoading(true);
      const data = await getNoteById(id);
      setTitle(data.title);
      setContent(data.content);
      setCollaborators(data.collaborators || []);
      setError('');
    } catch (err) {
      setError('Failed to load note');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    try {
      setSaving(true);
      setError('');
      
      if (isNewNote) {
        const newNote = await createNote({ title, content });
        setSuccessMessage('Note created successfully!');
        setTimeout(() => {
          navigate(`/notes/${newNote._id}`);
        }, 1000);
      } else {
        await updateNote(id, { title, content });
        setSuccessMessage('Note saved successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (err) {
      setError('Failed to save note');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleAddCollaborator = async (e) => {
    e.preventDefault();
    
    if (!collaboratorEmail.trim()) {
      setError('Please enter an email address');
      return;
    }

    if (isNewNote) {
      setError('Please save the note first before adding collaborators');
      return;
    }

    try {
      setError('');
      const data = await addCollaborator(id, collaboratorEmail);
      setCollaborators(data.collaborators);
      setCollaboratorEmail('');
      setSuccessMessage('Collaborator added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add collaborator');
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteNote(id);
      setSuccessMessage('Note deleted successfully!');
      setTimeout(() => {
        navigate('/notes');
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete note');
      console.error(err);
      setShowDeleteConfirm(false);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'color': [] }, { 'background': [] }],
      ['link'],
      ['clean']
    ],
  };

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet',
    'color', 'background',
    'link'
  ];

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mb-4"></div>
            <p className="text-gray-500 text-lg">Loading note...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg shadow-lg p-6 mb-8 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">
                {isNewNote ? 'Create New Note' : 'Edit Note'}
              </h1>
            </div>
            <button
              onClick={() => navigate('/notes')}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
            >
              <span>←</span>
              <span>Back</span>
            </button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-100 border-2 border-green-400 text-green-800 px-6 py-4 rounded-lg mb-6 shadow-md">
            <span className="font-semibold">{successMessage}</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-2 border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6 shadow-md">
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* Note Form */}
        <div className="bg-cyan-50 rounded-lg shadow-lg p-8 mb-8">
          <form onSubmit={handleSave}>
            <div className="mb-8">
              <label className="block text-gray-700 text-lg font-bold mb-3">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter an awesome title..."
                className="w-full px-6 py-4 text-xl border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 text-lg font-bold mb-3">
                Content
              </label>
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                <ReactQuill
                  theme="snow"
                  value={content}
                  onChange={setContent}
                  modules={modules}
                  formats={formats}
                  placeholder="Start writing your amazing note here..."
                  className="bg-white"
                  style={{ height: '400px', marginBottom: '50px' }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center gap-3 pt-4">
              <div>
                {!isNewNote && (
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-md"
                  >
                    Delete Note
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/notes')}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-blue-400 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 shadow-md"
                >
                  {saving ? 'Saving...' : (isNewNote ? 'Create Note' : 'Save Changes')}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Collaborators Section */}
        {!isNewNote && (
          <div className="bg-cyan-50 rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Collaborators
            </h2>
            
            <form onSubmit={handleAddCollaborator} className="mb-8">
              <div className="flex gap-3">
                <input
                  type="email"
                  value={collaboratorEmail}
                  onChange={(e) => setCollaboratorEmail(e.target.value)}
                  placeholder="Enter collaborator email (e.g., admin@123)"
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  className="bg-green-400 hover:bg-green-500 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-md"
                >
                  Add
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-3">
                Invite others to collaborate on this note
              </p>
            </form>

            {collaborators.length > 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-600 mb-4 font-medium">
                  {collaborators.length} collaborator{collaborators.length > 1 ? 's' : ''} on this note:
                </p>
                {collaborators.map((collaborator, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-blue-50 border-2 border-blue-200 px-6 py-4 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="bg-indigo-400 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                        {collaborator.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{collaborator.name}</p>
                        <p className="text-sm text-gray-600">{collaborator.email}</p>
                      </div>
                    </div>
                    <span className="text-green-600 font-semibold">Active</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-gray-600 text-lg mb-2 font-medium">No collaborators yet</p>
                <p className="text-gray-500">Invite someone to work together on this note</p>
              </div>
            )}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-cyan-50 rounded-lg shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Delete Note?</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete this note? This action cannot be undone and all collaborators will lose access.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 bg-rose-400 hover:bg-rose-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteEditor;
