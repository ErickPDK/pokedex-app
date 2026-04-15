import React, { useState } from 'react';
import './PokemonCard.css';

const PokemonCard = ({ pokemon }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const typeColors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  };

  const getTypeColor = (typeName) => typeColors[typeName] || '#999';
  const getPrimaryType = () => pokemon.types[0]?.type?.name || 'normal';

  return (
    <div className="pokemon-card-container" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`pokemon-card ${isFlipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="pokemon-card-front">
          <div
            className="pokemon-card-header"
            style={{ backgroundColor: getTypeColor(getPrimaryType()) }}
          >
            <span className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</span>
            <span className="pokemon-name">{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</span>
          </div>
          <div className="pokemon-card-image">
            <img
              src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
            />
          </div>
          <div className="pokemon-card-types">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="type-badge"
                style={{ backgroundColor: getTypeColor(t.type.name) }}
              >
                {t.type.name.toUpperCase()}
              </span>
            ))}
          </div>
          <div className="pokemon-card-footer">
            <p className="tap-hint">Toca para ver detalles</p>
          </div>
        </div>

        {/* Back */}
        <div className="pokemon-card-back">
          <div
            className="pokemon-card-header"
            style={{ backgroundColor: getTypeColor(getPrimaryType()) }}
          >
            <span className="pokemon-name">{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</span>
          </div>
          <div className="pokemon-stats">
            <div className="stat-row">
              <span className="stat-label">HP:</span>
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{
                    width: `${(pokemon.stats[0]?.base_stat || 0) * 0.5}%`,
                    backgroundColor: '#ff6b6b',
                  }}
                />
              </div>
              <span className="stat-value">{pokemon.stats[0]?.base_stat || 0}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">ATK:</span>
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{
                    width: `${(pokemon.stats[1]?.base_stat || 0) * 0.5}%`,
                    backgroundColor: '#ffa94d',
                  }}
                />
              </div>
              <span className="stat-value">{pokemon.stats[1]?.base_stat || 0}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">DEF:</span>
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{
                    width: `${(pokemon.stats[2]?.base_stat || 0) * 0.5}%`,
                    backgroundColor: '#74c0fc',
                  }}
                />
              </div>
              <span className="stat-value">{pokemon.stats[2]?.base_stat || 0}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">SPD:</span>
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{
                    width: `${(pokemon.stats[5]?.base_stat || 0) * 0.5}%`,
                    backgroundColor: '#b197fc',
                  }}
                />
              </div>
              <span className="stat-value">{pokemon.stats[5]?.base_stat || 0}</span>
            </div>
          </div>
          <div className="pokemon-card-footer">
            <p className="tap-hint">Toca para volver</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
