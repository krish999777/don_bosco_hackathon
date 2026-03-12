import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Axios instance
  const api = axios.create({
    baseURL: 'http://127.0.0.1:5001/api',
  });

  api.interceptors.request.use(
    (config) => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      if (userInfo && userInfo.token) {
        config.headers.Authorization = `Bearer ${userInfo.token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate(data.role === 'EMPLOYER' ? '/employer/dashboard' : '/user/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      const { data } = await api.post('/auth/register', userData);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate(data.role === 'EMPLOYER' ? '/employer/dashboard' : '/user/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, api }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
