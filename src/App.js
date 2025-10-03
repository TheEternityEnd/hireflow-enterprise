// src/App.js

import React, { useState, useEffect } from 'react';
import UserDashboard from './components/UserDashboard';
import EnterpriseLogin from './components/EnterpriseLogin'; // Importamos el login
import './App.css';

function App() {
  // Estado para saber si la empresa ha iniciado sesión
  const [company, setCompany] = useState(null);

  // Al cargar la app, revisamos si hay una empresa guardada en la sesión
  useEffect(() => {
    const loggedInCompany = sessionStorage.getItem('loggedInCompany');
    if (loggedInCompany) {
      setCompany(loggedInCompany);
    }
  }, []);

  // Esta función se la pasamos al componente de Login
  const handleLoginSuccess = (companyName) => {
    // Guardamos el nombre en el estado para cambiar de vista
    setCompany(companyName);
    // Y lo guardamos en sessionStorage para persistencia
    sessionStorage.setItem('loggedInCompany', companyName);
  };

  const handleLogout = () => {
    setCompany(null);
    sessionStorage.removeItem('loggedInCompany');
  };

  return (
    <div className="App">
      {/* --- RENDERIZADO CONDICIONAL --- */}
      {company ? (
        // Si hay una empresa logueada, muestra el Dashboard
        <>
          <header className="App-header">
            <h1>Dashboard de Usuarios</h1>
            <div className="header-info">
              <span>Empresa: <strong>{company}</strong></span>
              <button onClick={handleLogout} className="logout-button">Salir</button>
            </div>
          </header>
          <main>
            <UserDashboard />
          </main>
        </>
      ) : (
        // Si no, muestra la página de Login
        <EnterpriseLogin onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;