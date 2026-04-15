import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PokemonCard from './PokemonCard';
import './PokemonList.css';

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(20);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`);
        const detailedData = await Promise.all(
          res.data.results.map(async (p) => {
            const detail = await axios.get(p.url);
            return detail.data;
          })
        );
        setPokemon(detailedData);
        setHasMore(res.data.next !== null);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchPokemon();
  }, [limit]);

  const handleLoadMore = () => {
    setLimit(prev => prev + 20);
  };

  if (loading) {
    return (
      <div className="pokemon-list-loading">
        <div className="spinner"></div>
        <p>Cargando datos de la PokeAPI...</p>
      </div>
    );
  }

  return (
    <div className="pokemon-list-container">
      <h2 className="pokemon-list-title">Pokédex</h2>
      <div className="pokemon-grid">
        {pokemon.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
      {hasMore && (
        <button className="load-more-btn" onClick={handleLoadMore}>
          Cargar más Pokémon
        </button>
      )}
    </div>
  );
};

export default PokemonList;
