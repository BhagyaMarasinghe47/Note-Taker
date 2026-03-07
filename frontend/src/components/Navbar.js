import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/authService';

const Navbar = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b-2 border-gray-200 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/notes" className="flex items-center space-x-3 group">
              <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-all">
                <span className="text-2xl font-bold text-blue-600">NT</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Note Taker</h1>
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
            
            <div className="bg-blue-100 p-2 rounded-lg">
              <span className="text-xl font-bold text-blue-600">{user?.name?.charAt(0).toUpperCase()}</span>
            </div>
            
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className="md:hidden bg-gray-50 border-t border-gray-200 px-4 pb-3 flex space-x-2">
        <Link 
          to="/dashboard" 
          className={`${
            isActive('/dashboard') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-3 py-2 rounded-lg text-xs font-semibold flex-1 text-center`}
        >
          Dashboard
        </Link>
        
        <Link 
          to="/notes" 
          className={`${
            isActive('/notes') 
              ? 'bg-blue-100 text-blue-700' 
              : 'text-gray-600'
          } px-3 py-2 rounded-lg text-xs font-semibold flex-1 text-center`}
        >
          Notes
        </Link>
        
        <Link 
          to="/notes/new" 
          className="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs font-semibold flex-1 text-center"
        >
          + New
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
