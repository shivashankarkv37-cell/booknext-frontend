import { createContext, useContext, useEffect, useState } from 'react';
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('booknest-user') || 'null'));
  useEffect(() => {
    if (user) localStorage.setItem('booknest-user', JSON.stringify(user));
    else localStorage.removeItem('booknest-user');
  }, [user]);
  const login = (email, password) => {
    const saved = JSON.parse(localStorage.getItem('booknest-account') || 'null');
    if (saved && saved.email === email && saved.password === password) { setUser({ name: saved.name, email: saved.email }); return true; }
    return false;
  };
  const register = account => { localStorage.setItem('booknest-account', JSON.stringify(account)); setUser({ name: account.name, email: account.email }); };
  return <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout: () => setUser(null), register }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
