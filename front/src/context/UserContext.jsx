// front/src/context/UserContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });


  const [userAppointments, setUserAppointments] = useState(() => {
    return []; 
  });


  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      fetchUserAppointments(user.id); 
    } else {
      localStorage.removeItem("user");
      setUserAppointments([]);
    }
  }, [user]);


  const fetchUserAppointments = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:3000/users/${userId}`);
      if (response.status === 200 && response.data.appointments) {
        setUserAppointments(response.data.appointments);
        localStorage.setItem("userAppointments", JSON.stringify(response.data.appointments));
      } else {
        setUserAppointments([]);
        localStorage.removeItem("userAppointments");
      }
    } catch (error) {
      console.error("Error fetching user appointments:", error);
      setUserAppointments([]); 
      localStorage.removeItem("userAppointments");
    }
  };


  const logoutUser = () => {
    setUser(null);
    };

  return (
    <UserContext.Provider
      value={{ 
        user, 
        setUser, 
        userAppointments, 
        setUserAppointments, 
        fetchUserAppointments, 
        logoutUser 
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
