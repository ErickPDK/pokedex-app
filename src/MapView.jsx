import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './MapView.css';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

// Gimnasios Pokémon famosos del mundo
const GYMS = [
  {
    id: 1,
    name: 'Pewter City Gym',
    leader: 'Brock',
    type: 'Rock',
    lat: 40.7580,
    lng: -73.9855,
    city: 'New York, USA'
  },
  {
    id: 2,
    name: 'Cerulean City Gym',
    leader: 'Misty',
    type: 'Water',
    lat: 42.3601,
    lng: -71.0589,
    city: 'Boston, USA'
  },
  {
    id: 3,
    name: 'Vermilion City Gym',
    leader: 'Lt. Surge',
    type: 'Electric',
    lat: 39.7392,
    lng: -104.9903,
    city: 'Denver, USA'
  },
  {
    id: 4,
    name: 'Celadon City Gym',
    leader: 'Erika',
    type: 'Grass',
    lat: 37.7749,
    lng: -122.4194,
    city: 'San Francisco, USA'
  },
  {
    id: 5,
    name: 'Fuchsia City Gym',
    leader: 'Janine',
    type: 'Poison',
    lat: 33.7490,
    lng: -84.3880,
    city: 'Atlanta, USA'
  },
  {
    id: 6,
    name: 'Saffron City Gym',
    leader: 'Sabrina',
    type: 'Psychic',
    lat: 41.8781,
    lng: -87.6298,
    city: 'Chicago, USA'
  },
  {
    id: 7,
    name: 'Cinnabar Island Gym',
    leader: 'Blaine',
    type: 'Fire',
    lat: 25.7617,
    lng: -80.1918,
    city: 'Miami, USA'
  },
  {
    id: 8,
    name: 'Viridian City Gym',
    leader: 'Giovanni',
    type: 'Ground',
    lat: 34.0522,
    lng: -118.2437,
    city: 'Los Angeles, USA'
  }
];

const typeColors = {
  'Rock': '#B8A038',
  'Water': '#6890F0',
  'Electric': '#F8D030',
  'Grass': '#78C850',
  'Poison': '#A040A0',
  'Psychic': '#F85888',
  'Fire': '#F08030',
  'Ground': '#E0C068'
};

const MapView = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [selectedGym, setSelectedGym] = useState(null);

  useEffect(() => {
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-98.5795, 39.8283],
      zoom: 3.5,
    });

    // Añadir controles de navegación
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Crear marcadores para cada gimnasio
    GYMS.forEach((gym) => {
      const markerColor = typeColors[gym.type] || '#999';

      // Crear elemento personalizado para el marcador
      const markerElement = document.createElement('div');
      markerElement.className = 'gym-marker';
      markerElement.style.backgroundColor = markerColor;
      markerElement.innerHTML = '⚔️';
      markerElement.addEventListener('click', () => setSelectedGym(gym));

      const marker = new mapboxgl.Marker(markerElement)
        .setLngLat([gym.lng, gym.lat])
        .addTo(map.current);

      // Agregar popup al marcador
      const popup = new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
          <div class="gym-popup">
            <h3>${gym.name}</h3>
            <p><strong>Líder:</strong> ${gym.leader}</p>
            <p><strong>Tipo:</strong> ${gym.type}</p>
            <p><strong>Ciudad:</strong> ${gym.city}</p>
          </div>
        `);

      marker.setPopup(popup);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  return (
    <div className="gym-map-container">
      <div ref={mapContainer} className="gym-map" />
      
      {selectedGym && (
        <div className="gym-details-card">
          <button className="close-btn" onClick={() => setSelectedGym(null)}>✕</button>
          <div className="gym-details-header" style={{ backgroundColor: typeColors[selectedGym.type] }}>
            <h3>{selectedGym.name}</h3>
            <p className="gym-type">{selectedGym.type.toUpperCase()}</p>
          </div>
          <div className="gym-details-body">
            <p><strong>🏆 Líder:</strong> {selectedGym.leader}</p>
            <p><strong>📍 Ubicación:</strong> {selectedGym.city}</p>
            <p><strong>💪 Tipo:</strong> {selectedGym.type}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;
