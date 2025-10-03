// src/components/UserDashboard.js

import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig'; // Importa la instancia de la DB
import { collection, getDocs } from 'firebase/firestore';
import UserDetailModal from './UserDetailModal'; // Importa el nuevo componente de modal
import './UserDashboard.css'; // Mantenemos y actualizamos los estilos

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null); // Para el usuario seleccionado en el modal
  const [isModalOpen, setIsModalOpen] = useState(false); // Para controlar la visibilidad del modal

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const usersCollectionRef = collection(db, 'users');
        const querySnapshot = await getDocs(usersCollectionRef);

        const usersList = querySnapshot.docs.map(doc => {
            const data = doc.data();
            // Accedemos a los datos anidados
            const experience = data.experiences && data.experiences.length > 0 ? data.experiences[0] : {};
            
            return {
                id: doc.id,
                // AHORA BUSCA EL NOMBRE EN EL LUGAR CORRECTO
                name: data.name || 'N/A', // <-- LÍNEA CORREGIDA
                email: data.email || 'N/A', // Esta línea está bien, el email sí está en experience
                title: experience.title || data.title || 'N/A',
                about: data.about || 'N/A',
                fullData: data 
            };
        });
        
        setUsers(usersList);
        setError(null);
      } catch (err) {
        setError("Error al cargar los datos de los usuarios.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const openModal = (user) => {
    setSelectedUser(user); // Pasamos todos los datos originales al modal
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  if (loading) {
    return <p className="loading-message">Cargando usuarios...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="dashboard-container">
      <h2>Perfiles de Usuario</h2>
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Título:</strong> {user.title}</p>
            <p><strong>Acerca de:</strong> {user.about}</p>
            <button className="view-details-button" onClick={() => openModal(user)}>Ver Detalles</button>
          </div>
        ))}
      </div>

      {isModalOpen && selectedUser && (
        <UserDetailModal user={selectedUser.fullData} userId={selectedUser.id} onClose={closeModal} />
      )}
    </div>
  );
};

export default UserDashboard;