import React, { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './OurPresenceMap.css';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// All your locations
const locations = [
  {
    id: 'hq',
    label: 'HQ',
    title: 'Uluka HQ',
    addressLine1: 'Saheed Nagar, Bhubaneswar',
    addressLine2: 'Odisha 751007, India',
    coords: [20.2961, 85.8245],
    mapsUrl: 'https://www.google.com/maps?q=20.2955,75.8245',
  },
  {
    id: 'puri',
    label: 'Puri',
    title: 'Uluka Puri Center',
    addressLine1: 'Near Grand Road, Puri',
    addressLine2: 'Odisha 752001, India',
    coords: [20.4863, 85.8105],
    mapsUrl: 'https://www.google.com/maps?q=20.2961,85.8245',
  },
  {
    id: 'cuttack',
    label: 'Cuttack',
    title: 'Uluka Cuttack Support',
    addressLine1: 'Link Road, Cuttack',
    addressLine2: 'Odisha 753012, India',
    coords: [20.4625, 85.8830],
    mapsUrl: 'https://www.google.com/maps?q=10.2961,55.8245',
  },
  {
    id: 'remote',
    label: 'Remote',
    title: 'Remote‑first',
    addressLine1: 'Online support across India',
    addressLine2: 'SSC · Railway · NDA · CDS',
    coords: [20.27, 85.84],
    mapsUrl: 'https://www.google.com/maps?q=20.5961,85.7745',
  },
];

function MapRecenter({ coords }) {
  const map = useMap();
  useMemo(() => {
    map.setView(coords, 10, { animate: true });
  }, [coords, map]);
  return null;
}

export default function OurPresenceMap() {
  const [activeId, setActiveId] = useState('hq');
  const activeLocation = locations.find((loc) => loc.id === activeId);

  return (
    <section className="presence-shell">
      <div className="presence-panel">
        <h2 className="presence-title">Our locations</h2>
        <p className="presence-text">
          Uluka currently operates from Odisha with a remote‑first model, so aspirants from any state can learn online.
        </p>

        <div className="presence-buttons">
          {locations.map((loc) => (
            <button
              key={loc.id}
              className={
                'presence-btn' + (loc.id === activeId ? ' presence-btn-active' : '')
              }
              onClick={() => setActiveId(loc.id)}
            >
              {loc.label}
            </button>
          ))}
        </div>

        <div className="presence-address-card">
          <div className="presence-address-label">Selected location</div>
          <h3>{activeLocation.title}</h3>
          <p>{activeLocation.addressLine1}</p>
          <p>{activeLocation.addressLine2}</p>
        </div>
      </div>

      <div className="presence-map-wrapper">
        <MapContainer
          center={activeLocation.coords}
          zoom={10}
          scrollWheelZoom={true}
          className="presence-map"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <Marker position={activeLocation.coords}>
            <Popup>
              <div>
                <strong>{activeLocation.title}</strong>
                <br />
                {activeLocation.addressLine1}
                <br />
                {activeLocation.addressLine2}
                <br />
                 <a
                  href={activeLocation.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#2563eb', textDecoration: 'underline', fontSize: '0.85rem' }}>

                  Open in Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
          <MapRecenter coords={activeLocation.coords} />
        </MapContainer>
      </div>
    </section>
  );
}
