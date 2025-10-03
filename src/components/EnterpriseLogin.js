// src/components/EnterpriseLogin.js

import React, { useState } from 'react';
import { dbEnterprise } from '../firebaseConfig';
// Importamos las funciones necesarias para hacer consultas
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import './EnterpriseLogin.css';

const EnterpriseLogin = ({ onLoginSuccess }) => {
  const [companyName, setCompanyName] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!companyName.trim() || !password.trim()) {
      setError('Ambos campos son obligatorios.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Usamos una nueva colección llamada "companies"
      const companiesRef = collection(dbEnterprise, 'companies');

      // 1. Creamos una consulta para buscar una empresa con el nombre introducido
      const q = query(companiesRef, where("company", "==", companyName.trim()));
      
      // 2. Ejecutamos la consulta
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        // --- CASO 1: LA EMPRESA NO EXISTE (REGISTRO) ---
        // Si no hay resultados, registramos la nueva empresa
        await addDoc(companiesRef, {
          company: companyName.trim(),
          password: password, // Contraseña en texto plano
          registeredAt: new Date(),
        });
        
        // Y procedemos al login exitoso
        onLoginSuccess(companyName.trim());

      } else {
        // --- CASO 2: LA EMPRESA YA EXISTE (LOGIN) ---
        // Si hay resultados, verificamos la contraseña
        const companyData = querySnapshot.docs[0].data();
        
        if (companyData.password === password) {
          // Si la contraseña coincide, el login es exitoso
          onLoginSuccess(companyName.trim());
        } else {
          // Si no coincide, mostramos un error
          setError('Contraseña incorrecta.');
          setIsLoading(false);
        }
      }

    } catch (err) {
      console.error("Error en el proceso de login/registro:", err);
      setError('Ocurrió un error. Inténtalo de nuevo.');
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>HireFlow Enterprise</h1>
        <p>Si la empresa no existe, se registrará automáticamente.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Nombre de la Empresa"
            className="login-input"
            disabled={isLoading}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="login-input"
            disabled={isLoading}
          />
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? 'Verificando...' : 'Continuar'}
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default EnterpriseLogin;