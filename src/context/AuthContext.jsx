
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Get saved user details
const savedUser = JSON.parse(localStorage.getItem('herhiveUser'));

export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser);

  // Sign in and save user details
  const signIn = (name, email) => {
    const userData = { name, email };

    localStorage.setItem('herhiveUser', JSON.stringify(userData));
    setUser(userData);
  };

  // Sign out and clear saved details
  const signOut = () => {
    localStorage.removeItem('herhiveUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Access authentication details from any component
export function useAuth() {
  return useContext(AuthContext);
}
