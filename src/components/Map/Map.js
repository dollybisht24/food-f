import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import './Map.css';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px'
};

const Map = ({ lat, lng, name }) => {
  const center = {
    lat: lat || 28.6139, // Default to Delhi
    lng: lng || 77.2090
  };

  // Note: You need to add your Google Maps API key
  // Get it from: https://console.cloud.google.com/apis/credentials
  const API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE';

  const getDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="map-container">
      <LoadScript googleMapsApiKey={API_KEY}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={15}
        >
          <Marker 
            position={center}
            title={name}
          />
        </GoogleMap>
      </LoadScript>
      
      <button className="directions-btn" onClick={getDirections}>
        <span>🧭</span> Get Directions
      </button>
    </div>
  );
};

export default Map;
