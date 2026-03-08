import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { getNotes } from '../services/notesService';
import { formatDate } from '../utils/dateUtils';

const SharedWithMe = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sharedNotes, setSharedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSharedNotes();
  }, []);

  const fetchSharedNotes = async () => {
    try {
      setLoading(true);
      const allNotes = await getNotes();
      
      // Filter notes where current user is a collaborator (not the owner)
      const shared = allNotes.filter(note => {
        const isOwner = note.owner._id === user?.id || note.owner._id === user?._id;
        const isCollaborator = note.collaborators?.some(
          collab => collab._id === user?.id || collab._id === user?._id
        );
        return !isOwner && isCollaborator;
      });
      
      setSharedNotes(shared);
      setError('');
    } catch (err) {
      setError('Failed to load shared notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getColorClass = (index) => {
    const colors = [
      'bg-blue-50 border-blue-200 hover:border-blue-300',
      'bg-green-50 border-green-200 hover:border-green-300',
      'bg-indigo-50 border-indigo-200 hover:border-indigo-300',
      'bg-rose-50 border-rose-200 hover:border-rose-300',
      'bg-amber-50 border-amber-200 hover:border-amber-300',
      'bg-teal-50 border-teal-200 hover:border-teal-300',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-400 to-indigo-400 text-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold mb-2">Shared With Me</h1>
          <p className="text-blue-100 text-lg">
            Notes that have been shared with you by other users
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading shared notes...</p>
          </div>
        ) : sharedNotes.length === 0 ? (
          /* Empty State */
          <div className="bg-cyan-50 rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Shared Notes</h2>
            <p className="text-gray-600 text-lg mb-6">
              You don't have any notes shared with you yet.
            </p>
            <p className="text-gray-500">
              When someone adds you as a collaborator, their notes will appear here.
            </p>
          </div>
        ) : (
          /* Shared Notes Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sharedNotes.map((note, index) => (
              <div
                key={note._id}
                onClick={() => navigate(`/notes/${note._id}`)}
                className={`${getColorClass(index)} border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 hover:shadow-lg`}
              >
                {/* Note Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {note.title}
                </h3>

                {/* Note Content Preview */}
                <div 
                  className="text-gray-600 text-sm mb-4 line-clamp-3"
                  dangerouslySetInnerHTML={{ 
                    __html: note.content.substring(0, 150) + (note.content.length > 150 ? '...' : '')
                  }}
                />

                {/* Owner Info */}
                <div className="border-t border-gray-300 pt-4 mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-medium">Shared by</span>
                    <div className="flex items-center space-x-2">
                      <div className="bg-blue-200 rounded-full w-6 h-6 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-700">
                          {note.owner?.name?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {note.owner?.name}
                      </span>
                    </div>
                  </div>

                  {/* Last Updated */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Last updated</span>
                    <span className="font-medium">{formatDate(note.updatedAt)}</span>
                  </div>

                  {/* Collaborator Count */}
                  {note.collaborators && note.collaborators.length > 1 && (
                    <div className="mt-2 text-xs text-blue-600">
                      {note.collaborators.length} collaborator{note.collaborators.length > 1 ? 's' : ''} total
                    </div>
                  )}
                </div>

                {/* Open Button */}
                <button className="mt-4 w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded-lg border-2 border-gray-300 transition-colors">
                  Open Note →
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        {!loading && sharedNotes.length > 0 && (
          <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">About Shared Notes</h3>
            <p className="text-gray-700">
              You can view and edit these notes as a collaborator. Changes you make 
              will be visible to the note owner and other collaborators.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SharedWithMe;
