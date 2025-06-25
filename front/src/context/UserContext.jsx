// front/src/context/UserContext.jsx
import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUserState] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error al parsear el usuario de localStorage:", error);
      return null;
    }
  });

  const [userAppointments, setUserAppointments] = useState(() => {
    try {
      const storedAppointments = localStorage.getItem('userAppointments');
      return storedAppointments ? JSON.parse(storedAppointments) : [];
    } catch (error) {
      console.error("Error al parsear los turnos de localStorage:", error);
      return [];
    }
  });

  const setUser = (userData) => {
    setUserState(userData);
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('user');
    }
  };

  const logoutUser = () => {
    setUser(null); 
    setUserAppointments([]); 
    localStorage.removeItem('user'); 
    localStorage.removeItem('userAppointments'); 
  };

  const fetchUserAppointments = useCallback(async (userId) => {
    if (!userId) {
      setUserAppointments([]);
      localStorage.removeItem('userAppointments');
      return;
    }
    try {
      console.log(userId);
      const response = await axios.get(`http://localhost:3000/appointments?userId=${userId}`);
      console.log(response.data)
      setUserAppointments(response.data);
      localStorage.setItem('userAppointments', JSON.stringify(response.data));
    } catch (error) {
      console.error('Error al obtener los turnos del usuario:', error);
      setUserAppointments([]);
      localStorage.removeItem('userAppointments');
    }
  }, []);

  useEffect(() => {
    if (user && user.id) {
      fetchUserAppointments(user.id);
    }
  }, [user, fetchUserAppointments]); 

  const contextValue = {
    user,
    setUser,
    logoutUser,
    userAppointments,
    setUserAppointments, 
    fetchUserAppointments
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};
