import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";

import axios from "axios";

const AuthContext = createContext();

const API_URL = "http://localhost:4000/api/v1/user";

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [loading, setLoading] = useState(true);


  // Check authentication when application starts
  useEffect(() => {

    const checkAuth = async () => {

      try {

        const response = await axios.get(`${API_URL}/me`, {
          withCredentials: true,
        });

        if (response.data.success) {
          setUser(response.data.user);
          setIsAuthenticated(true);
        }

      } catch (error) {

        setUser(null);
        setIsAuthenticated(false);

      } finally {

        setLoading(false);

      }
    };

    checkAuth();

  }, []);


  // Login
    const login = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
    };


  // Logout
    const logout = async () => {

        try {

        await axios.post(
            `${API_URL}/logout`,
            {},
            { withCredentials: true }
        );

        setUser(null);
        setIsAuthenticated(false);

        } catch (error) {

        console.error("Logout failed:", error);

        }
    };


  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);