import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getNotes, deleteNote, searchNotes } from '../services/notesService';
import { formatDate } from '../utils/dateUtils';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(data);
      setError('');
    } catch (err) {
      setError('Failed to load notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchNotes();
      return;
    }

    try {
      setLoading(true);
      const data = await searchNotes(searchQuery);
      setNotes(data);
      setError('');
    } catch (err) {
      setError('Search failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await deleteNote(id);
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      setError('Failed to delete note');
      console.error(err);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    fetchNotes();
  };

  const getColorClass = (index) => {
    const colors = [
      'bg-blue-50 border-blue-200',
      'bg-green-50 border-green-200',
      'bg-indigo-50 border-indigo-200',
      'bg-rose-50 border-rose-200',
      'bg-amber-50 border-amber-200',
      'bg-teal-50 border-teal-200'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg shadow-lg p-8 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h1 className="text-4xl font-bold mb-2">My Notes Collection</h1>
              <p className="text-blue-50">
                {loading ? 'Loading...' : `${notes.length} note${notes.length !== 1 ? 's' : ''} in your collection`}
              </p>
            </div>
            <Link
              to="/notes/new"
              className="bg-white hover:bg-blue-50 text-blue-600 px-8 py-4 rounded-lg font-bold transition-all shadow-md flex items-center space-x-2"
            >
              <span className="text-xl">+</span>
              <span>New Note</span>
            </Link>
          </div>
        </div>

        {/* Search Bar with View Toggle */}
        <div className="bg-cyan-50 rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search notes by title or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-400 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md"
              >
                Search
              </button>
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
                >
                  Clear
                </button>
              )}
              <div className="flex border-2 border-gray-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-3 ${viewMode === 'grid' ? 'bg-blue-400 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors`}
                >
                  ⊞
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-3 ${viewMode === 'list' ? 'bg-blue-400 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors`}
                >
                  ☰
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border-2 border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6 shadow-md">
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-gray-500 mt-4 text-lg">Loading your notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-20 bg-cyan-50 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              {searchQuery ? 'No notes found' : 'Your notes collection is empty'}
            </h3>
            <p className="text-gray-600 text-lg mb-8">
              {searchQuery 
                ? 'Try adjusting your search terms' 
                : 'Start creating amazing notes and organize your thoughts!'}
            </p>
            {!searchQuery && (
              <Link
                to="/notes/new"
                className="inline-flex items-center space-x-2 bg-blue-400 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-md"
              >
                <span className="text-xl">+</span>
                <span>Create Your First Note</span>
              </Link>
            )}
          </div>
        ) : (
          /* Notes Display */
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
          }>
            {notes.map((note, index) => (
              <div
                key={note._id}
                className={`${getColorClass(index)} border-2 rounded-lg shadow-md hover:shadow-lg transition-all p-6 ${
                  viewMode === 'list' ? 'flex items-center justify-between' : ''
                }`}
              >
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <div className="flex justify-between items-start mb-3">
                    <h3 
                      className="text-2xl font-bold text-gray-900 flex-1 cursor-pointer hover:text-blue-600 transition-colors"
                      onClick={() => navigate(`/notes/${note._id}`)}
                    >
                      {note.title}
                    </h3>
                  </div>
                  
                  <div 
                    className="text-gray-700 mb-4 line-clamp-3 cursor-pointer"
                    onClick={() => navigate(`/notes/${note._id}`)}
                    dangerouslySetInnerHTML={{ 
                      __html: note.content.substring(0, 150) + (note.content.length > 150 ? '...' : '')
                    }}
                  />
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4 pb-4 border-b border-gray-300">
                    <span className="font-medium">{formatDate(note.updatedAt)}</span>
                    {note.collaborators && note.collaborators.length > 0 && (
                      <span className="bg-indigo-400 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {note.collaborators.length} collaborator{note.collaborators.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/notes/${note._id}`)}
                      className="flex-1 bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(note._id)}
                      className="bg-rose-400 hover:bg-rose-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
