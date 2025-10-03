// src/components/UserDetailModal.js

import React, { useState } from 'react'; // Asegúrate de importar useState
import { db } from '../firebaseConfig'; // Importa la conexión a la DB
import { doc, updateDoc } from 'firebase/firestore'; // Funciones para actualizar el documento
import './UserDetailModal.css';

const UserDetailModal = ({ user, userId, onClose }) => {
    // Estados para manejar el feedback del botón
    const [isHiring, setIsHiring] = useState(false);
    const [hireStatus, setHireStatus] = useState('');

    if (!user) return null;

    // Función que se ejecuta al hacer clic en "Contratar"
    const handleHire = async () => {
        setIsHiring(true);
        setHireStatus('Procesando...');

        try {
        // 1. Crea una referencia al documento del usuario usando su ID
        const userDocRef = doc(db, 'users', userId);

        // 2. Actualiza el documento con los nuevos datos
        await updateDoc(userDocRef, {
            status: 'contratado',
            fechaContratacion: new Date() // Guardamos la fecha actual
        });

        setHireStatus('¡Usuario contratado con éxito!');

        // Cierra el modal después de 2 segundos para ver el mensaje
        setTimeout(() => {
            onClose();
        }, 2000);

        } catch (error) {
        console.error("Error al actualizar el documento:", error);
        setHireStatus('Hubo un error. Por favor, inténtalo de nuevo.');
        setIsHiring(false);
        }
    };

  // Extraemos la primera experiencia para datos principales como nombre y email
  const mainExperience = user.experiences && user.experiences.length > 0 ? user.experiences[0] : {};

  return (
    <div className="modal-overlay" onClick={onClose}>
      {/* Detenemos la propagación para que al hacer clic dentro del modal no se cierre */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        
        <div className="modal-header">
          {/* Usamos el nombre y el título de la primera experiencia o el headline general */}
          <h2 className="user-name">{user.name || 'Usuario sin nombre'}</h2> {/* <-- LÍNEA CORREGIDA */}
          <p className="user-headline">{mainExperience.title || user.headline || 'Sin título profesional'}</p>
          <p className="user-location">{user.location || 'Ubicación no especificada'}</p>
        </div>

        <div className="modal-scrollable-content">
          {/* Sección "Acerca de" */}
          {user.about && (
            <div className="modal-section">
              <h3>Acerca de</h3>
              <p>{user.about}</p>
            </div>
          )}

          {/* Sección "Experiencia" */}
          {user.experiences && user.experiences.length > 0 && (
            <div className="modal-section">
              <h3>Experiencia</h3>
              {user.experiences.map((exp, index) => (
                <div key={index} className="experience-item">
                  <h4>{exp.title || 'Puesto no especificado'}</h4>
                  <p className="company-name">{exp.company || 'Empresa no especificada'}</p>
                  {/* Puedes agregar fechas si las tienes en tus datos */}
                </div>
              ))}
            </div>
          )}

          {/* Sección "Educación" */}
          {user.education && user.education.length > 0 && (
            <div className="modal-section">
              <h3>Educación</h3>
              {user.education.map((edu, index) => (
                <div key={index} className="education-item">
                  <h4>{edu.degree || 'Título no especificado'}</h4>
                  <p className="school-name">{edu.school || 'Institución no especificada'}</p>
                  <p className="education-year">{edu.year || ''}</p>
                </div>
              ))}
            </div>
          )}

          {/* Sección "Habilidades" */}
          {user.skills && user.skills.length > 0 && (
            <div className="modal-section">
              <h3>Habilidades</h3>
              <div className="skills-container">
                {user.skills.map((skill, index) => (
                  <span key={index} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button 
            className="hire-button" 
            onClick={handleHire} 
            disabled={isHiring || hireStatus.includes('éxito')}
          >
            {isHiring ? 'Contratando...' : 'Contratar'}
          </button>
          {hireStatus && <p className="hire-status">{hireStatus}</p>}
        </div>
      </div>
    </div>
  );
};

export default UserDetailModal;