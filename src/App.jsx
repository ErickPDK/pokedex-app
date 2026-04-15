import React, { useState, useEffect } from 'react';
import PokemonList from './PokemonList';
import MapView from './MapView';
import './App.css';

function App() {
  const [trainerName, setTrainerName] = useState(localStorage.getItem('trainerName') || '');
  const [isEditing, setIsEditing] = useState(!trainerName);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const saveTrainerName = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    localStorage.setItem('trainerName', name);
    setTrainerName(name);
    setIsEditing(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Pokédex</h1>
          {trainerName && (
            <div className="trainer-info">
              <p className="trainer-label">Entrenador:</p>
              <p className="trainer-name">{trainerName}</p>
            </div>
          )}
        </div>
      </header>

      {isEditing ? (
        <main className="main-content">
          <div className="trainer-setup">
            <h2 className="setup-title">Comienza tu aventura Pokémon</h2>
            <form onSubmit={saveTrainerName} className="setup-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Introduce tu nombre de Entrenador:
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Ej: Ash Ketchum"
                  required
                  autoFocus
                />
              </div>
              <button type="submit" className="form-button">
                Comenzar Aventura
              </button>
            </form>
          </div>
        </main>
      ) : (
        <main className="main-content">
          <div className="content-grid">
            <div className="pokemon-section">
              <PokemonList />
            </div>
            {!isMobile && (
              <aside className="map-section">
                <div className="map-card">
                  <h2 className="map-title">Gimnasios Pokémon</h2>
                  <MapView />
                </div>
              </aside>
            )}
          </div>
        </main>
      )}

      <footer className="app-footer">
        <p>© 2024 Pokédex App | Datos de PokeAPI</p>
      </footer>
    </div>
  );
}

export default App;
