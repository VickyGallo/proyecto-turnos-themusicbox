// front/src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './views/Home/Home';
import PerfilUsuario from './views/PerfilUsuario/PerfilUsuario';
import MisTurnos from './views/MisTurnos/MisTurnos';
import Contact from './views/Contact/Contact';
import Register from './views/Register/Register';
import Login from './views/Login/Login';
import Navbar from './components/Navbar/Navbar';
import CrearTurno from './views/CrearTurno/CrearTurno';
import './App.css';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider> {}
      <div className="layout-container">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mis-turnos" element={<MisTurnos />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/crear-turno" element={<CrearTurno />} />
          <Route path="/perfil" element={<PerfilUsuario />} />
        </Routes>

        <footer className="footer">
          <p>@ TheMusicBox_BA | themusicbox@email.com | +54 9 11 8765 4321</p>
        </footer>
      </div>
    </UserProvider>
  );
}

export default App;
