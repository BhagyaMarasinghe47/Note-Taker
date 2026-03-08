import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b-2 border-gray-200 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 rounded-lg overflow-hidden group-hover:opacity-90 transition-all">
                <img src="/logo.jpg" alt="QuickNote Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">QuickNote</h1>
                <p className="text-xs text-gray-500">Collaborate & Create</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-2">
              <Link 
                to="/dashboard" 
                className={`${
                  isActive('/dashboard') 
                    ? 'bg-blue-100 text-blue-700 border-blue-300' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } px-4 py-2 rounded-lg text-sm font-semibold transition-all border-2 border-transparent`}
              >
                Dashboard
              </Link>
              
              <Link 
                to="/notes" 
                className={`${
                  isActive('/notes') 
                    ? 'bg-blue-100 text-blue-700 border-blue-300' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } px-4 py-2 rounded-lg text-sm font-semibold transition-all border-2 border-transparent`}
              >
                My Notes
              </Link>
              
              <Link 
                to="/shared" 
                className={`${
                  isActive('/shared') 
                    ? 'bg-blue-100 text-blue-700 border-blue-300' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } px-4 py-2 rounded-lg text-sm font-semibold transition-all border-2 border-transparent`}
              >
                Shared With Me
              </Link>
              
              <Link 
                to="/notes/new" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                + New Note
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-right">
              <p className="text-gray-900 font-semibold">{user?.name}</p>
              <p className="text-gray-500 text-xs">{user?.email}</p>
            </div>
            
            <Link 
              to="/profile"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-blue-300 hover:border-blue-400 transition-colors">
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
                  <div className="bg-blue-100 w-full h-full flex items-center justify-center">
                    <span className="text-xl font-bold text-blue-600">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className="md:hidden bg-gray-50 border-t border-gray-200 px-4 pb-3 grid grid-cols-4 gap-2">
        <Link 
          to="/dashboard" 
          className={`${
            isActive('/dashboard') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-2 py-2 rounded-lg text-xs font-semibold text-center`}
        >
          Dashboard
        </Link>
        
        <Link 
          to="/notes" 
          className={`${
            isActive('/notes') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-2 py-2 rounded-lg text-xs font-semibold text-center`}
        >
          My Notes
        </Link>
        
        <Link 
          to="/shared" 
          className={`${
            isActive('/shared') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-2 py-2 rounded-lg text-xs font-semibold text-center`}
        >
          Shared
        </Link>
        
        <Link 
          to="/profile" 
          className={`${
            isActive('/profile') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-2 py-2 rounded-lg text-xs font-semibold text-center`}
        >
          Profile
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
