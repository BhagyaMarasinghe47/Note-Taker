import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { logout } from '../services/authService';
import { getNotes } from '../services/notesService';

const Profile = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalNotes: 0,
    ownedNotes: 0,
    sharedNotes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const allNotes = await getNotes();
      
      const owned = allNotes.filter(note => 
        note.owner._id === user?.id || note.owner._id === user?._id
      ).length;
      
      const shared = allNotes.filter(note => {
        const isOwner = note.owner._id === user?.id || note.owner._id === user?._id;
        const isCollaborator = note.collaborators?.some(
          collab => collab._id === user?.id || collab._id === user?._id
        );
        return !isOwner && isCollaborator;
      }).length;
      
      setStats({
        totalNotes: allNotes.length,
        ownedNotes: owned,
        sharedNotes: shared,
      });
    } catch (err) {
      console.error('Failed to fetch user stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-blue-500 text-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-4xl font-bold mb-2">Profile</h1>
          <p className="text-blue-100 text-lg">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-center space-x-6 mb-8">
            {/* Avatar */}
            <div className="bg-blue-500 rounded-full w-24 h-24 flex items-center justify-center shadow-lg">
              <span className="text-4xl font-bold text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{user?.name}</h2>
              <p className="text-gray-600 text-lg">{user?.email}</p>
              <div className="mt-3">
                <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Active Member
                </span>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Account Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                <p className="text-lg font-semibold text-gray-900">{user?.name}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                <p className="text-lg font-semibold text-gray-900">{user?.email}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 mb-1">Member Since</label>
                <p className="text-lg font-semibold text-gray-900">March 2026</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-500 mb-1">Account Status</label>
                <p className="text-lg font-semibold text-green-600">Active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Your Activity</h3>
          
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading statistics...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
                <p className="text-sm text-gray-600 mb-2">Total Notes</p>
                <p className="text-4xl font-bold text-blue-600">{stats.totalNotes}</p>
              </div>
              
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
                <p className="text-sm text-gray-600 mb-2">Notes Created</p>
                <p className="text-4xl font-bold text-green-600">{stats.ownedNotes}</p>
              </div>
              
              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-6 text-center">
                <p className="text-sm text-gray-600 mb-2">Shared With You</p>
                <p className="text-4xl font-bold text-indigo-600">{stats.sharedNotes}</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Account Actions</h3>
          
          <div className="space-y-4">
            <button
              onClick={() => navigate('/notes')}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <span>Go to My Notes</span>
              <span>→</span>
            </button>
            
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <span>View Dashboard</span>
              <span>→</span>
            </button>
            
            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Logout Confirmation Dialog */}
        {showLogoutConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Logout</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to logout? You'll need to login again to access your notes.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
