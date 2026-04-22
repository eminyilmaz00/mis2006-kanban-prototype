import { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Mock login logic
  const login = (username) => {
    let role = 'User'; // Default role
    if (username.toLowerCase() === 'admin') role = 'Admin';
    if (username.toLowerCase() === 'staff') role = 'Staff';

    setUser({ username, role });
    
    // Redirect to specific dashboard based on role
    if (role === 'Admin') navigate('/admin-dashboard');
    else if (role === 'Staff') navigate('/staff-dashboard');
    else navigate('/user-dashboard');
  };

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);