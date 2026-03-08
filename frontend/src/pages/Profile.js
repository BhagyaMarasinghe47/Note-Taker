import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { logout } from '../services/authService';
import { getNotes } from '../services/notesService';
import { uploadAvatar, deleteAvatar } from '../services/avatarService';

const Profile = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [stats, setStats] = useState({
    totalNotes: 0,
    ownedNotes: 0,
    sharedNotes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState('');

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

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setAvatarMessage('Please select an image file');
      setTimeout(() => setAvatarMessage(''), 3000);
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setAvatarMessage('File size must be less than 5MB');
      setTimeout(() => setAvatarMessage(''), 3000);
      return;
    }

    try {
      setUploadingAvatar(true);
      setAvatarMessage('');
      
      const formData = new FormData();
      formData.append('avatar', file);
      
      const response = await uploadAvatar(formData);
      
      // Update user context with new avatar
      setUser(prev => ({ ...prev, avatar: response.avatar }));
      
      setAvatarMessage('Avatar updated successfully!');
      setTimeout(() => setAvatarMessage(''), 3000);
    } catch (err) {
      console.error('Avatar upload failed:', err);
      setAvatarMessage(err.response?.data?.message || 'Failed to upload avatar');
      setTimeout(() => setAvatarMessage(''), 3000);
    } finally {
      setUploadingAvatar(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteAvatar = async () => {
    try {
      setUploadingAvatar(true);
      setAvatarMessage('');
      
      const response = await deleteAvatar();
      
      // Update user context with default avatar
      setUser(prev => ({ ...prev, avatar: response.avatar }));
      
      setAvatarMessage('Avatar reset to default');
      setTimeout(() => setAvatarMessage(''), 3000);
    } catch (err) {
      console.error('Avatar deletion failed:', err);
      setAvatarMessage('Failed to reset avatar');
      setTimeout(() => setAvatarMessage(''), 3000);
    } finally {
      setUploadingAvatar(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#A8DADC' }}>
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
          {avatarMessage && (
            <div className={`mb-4 px-4 py-3 rounded-lg ${
              avatarMessage.includes('success') || avatarMessage.includes('updated') || avatarMessage.includes('reset')
                ? 'bg-green-100 text-green-800 border border-green-300'
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}>
              {avatarMessage}
            </div>
          )}
          
          <div className="flex items-start space-x-6 mb-8">
            {/* Avatar with Upload */}
            <div className="flex flex-col items-center space-y-3">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-300 shadow-lg">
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
                    <div className="bg-blue-500 w-full h-full flex items-center justify-center">
                      <span className="text-5xl font-bold text-white">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Overlay on hover */}
                <div 
                  onClick={handleAvatarClick}
                  className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <span className="text-white text-sm font-semibold">Change</span>
                </div>
              </div>
              
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              
              {/* Avatar buttons */}
              <div className="flex flex-col space-y-2 w-full">
                <button
                  onClick={handleAvatarClick}
                  disabled={uploadingAvatar}
                  className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploadingAvatar ? 'Uploading...' : 'Upload Photo'}
                </button>
                
                {user?.avatar && user.avatar !== '/default-avatar.png' && (
                  <button
                    onClick={handleDeleteAvatar}
                    disabled={uploadingAvatar}
                    className="bg-rose-400 hover:bg-rose-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{user?.name}</h2>
              <p className="text-gray-600 text-lg">{user?.email}</p>
              <div className="mt-3">
                <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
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
        <div className="bg-cyan-50 rounded-lg shadow-md p-8 mb-6">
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
        <div className="bg-cyan-50 rounded-lg shadow-md p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Account Actions</h3>
          
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full bg-rose-400 hover:bg-rose-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Logout Confirmation Dialog */}
        {showLogoutConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-cyan-50 rounded-lg shadow-xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Logout</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to logout? You'll need to login again to access your notes.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 bg-rose-400 hover:bg-rose-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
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
