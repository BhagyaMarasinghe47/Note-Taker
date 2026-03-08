import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { getNotes } from '../services/notesService';
import { formatDate } from '../utils/dateUtils';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalNotes: 0,
    recentNotes: [],
    collaboratingNotes: 0,
    sharedNotes: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const notes = await getNotes();
      const collaborating = notes.filter(note => 
        note.collaborators && note.collaborators.length > 0
      ).length;
      
      // Calculate shared notes (where user is collaborator, not owner)
      const shared = notes.filter(note => {
        const isOwner = note.owner._id === user?.id || note.owner._id === user?._id;
        const isCollaborator = note.collaborators?.some(
          collab => collab._id === user?.id || collab._id === user?._id
        );
        return !isOwner && isCollaborator;
      }).length;
      
      setStats({
        totalNotes: notes.length,
        recentNotes: notes.slice(0, 5),
        collaboratingNotes: collaborating,
        sharedNotes: shared
      });
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, color, bgColor, borderColor }) => (
    <div className={`${bgColor} border-2 ${borderColor} rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-200`}>
      <div className="flex flex-col">
        <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
        <p className={`text-3xl font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-100 rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
            {/* Left Illustration */}
            <div className="flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <img 
                  src="/hero-illustration.png" 
                  alt="Note taking illustration" 
                  className="w-full h-auto"
                  onError={(e) => {
                    console.error('Image failed to load');
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            </div>
            
            {/* Right Content */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
                Take <span className="italic">notes</span> and <span className="italic">share</span>
              </h1>
              <h2 className="text-4xl md:text-5xl font-bold text-blue-600 italic" style={{ fontFamily: 'cursive' }}>
                with ease
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Effortlessly capture and beautifully showcase your most precious moments with our user-friendly note-taking app. Collaborate on your ideas and share them seamlessly.
              </p>
              <button
                onClick={() => navigate('/notes/new')}
                className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-4 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h2>
          <p className="text-gray-600 text-lg">
            Here's what's happening with your notes today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Notes"
            value={loading ? '...' : stats.totalNotes}
            color="text-blue-600"
            bgColor="bg-blue-50"
            borderColor="border-blue-200"
          />
          <StatCard
            title="Collaborating"
            value={loading ? '...' : stats.collaboratingNotes}
            color="text-green-600"
            bgColor="bg-green-50"
            borderColor="border-green-200"
          />
          <StatCard
            title="Shared Notes"
            value={loading ? '...' : stats.sharedNotes}
            color="text-indigo-600"
            bgColor="bg-indigo-50"
            borderColor="border-indigo-200"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-cyan-50 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/notes/new')}
              className="bg-blue-400 hover:bg-blue-500 text-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center"
            >
              <span className="font-semibold text-lg">Create New Note</span>
            </button>
            
            <button
              onClick={() => navigate('/notes')}
              className="bg-green-400 hover:bg-green-500 text-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center"
            >
              <span className="font-semibold text-lg">View All Notes</span>
            </button>
            
            <button
              onClick={() => navigate('/notes')}
              className="bg-indigo-400 hover:bg-indigo-500 text-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center"
            >
              <span className="font-semibold text-lg">Search Notes</span>
            </button>
          </div>
        </div>

        {/* Recent Notes */}
        <div className="bg-cyan-50 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Notes</h2>
            <Link
              to="/notes"
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <span>→</span>
            </Link>
          </div>
          
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading notes...</div>
          ) : stats.recentNotes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No notes yet</p>
              <p className="text-gray-500 mb-6">Start creating your first note to get organized.</p>
              <button
                onClick={() => navigate('/notes/new')}
                className="bg-blue-400 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2"
              >
                <span>+</span>
                <span>Create Your First Note</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {stats.recentNotes.map((note) => (
                <div
                  key={note._id}
                  onClick={() => navigate(`/notes/${note._id}`)}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer bg-gradient-to-r from-cyan-50 to-blue-50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 hover:text-blue-600">
                        {note.title}
                      </h3>
                      <div 
                        className="text-gray-600 text-sm mb-2 line-clamp-2"
                        dangerouslySetInnerHTML={{ 
                          __html: note.content.substring(0, 100) + (note.content.length > 100 ? '...' : '')
                        }}
                      />
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>Updated {formatDate(note.updatedAt)}</span>
                        {note.collaborators && note.collaborators.length > 0 && (
                          <span className="text-blue-600">
                            {note.collaborators.length} collaborator{note.collaborators.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="ml-4 text-blue-600">
                      →
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Profile Card */}
        <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-400">
                {user?.avatar ? (
                  <img 
                    src={user.avatar.startsWith('/uploads') 
                      ? `http://localhost:5000${user.avatar}` 
                      : user.avatar.startsWith('http') 
                        ? user.avatar 
                        : '/default-avatar.png'
                    } 
                    alt={user?.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/default-avatar.png';
                    }}
                  />
                ) : (
                  <div className="bg-blue-200 w-full h-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-700">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{user?.name}</h3>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-500 text-sm mb-1">Member since</p>
              <p className="text-lg font-semibold text-gray-900">March 2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
