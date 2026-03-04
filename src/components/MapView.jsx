import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const BRANCH_COLORS = {
  army: '#4ade80',
  navy: '#60a5fa',
  air_force: '#38bdf8',
  marines: '#f87171',
  joint: '#fbbf24',
};

function createIcon(branch) {
  const color = BRANCH_COLORS[branch] || '#ffffff';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="40" viewBox="0 0 28 40">
    <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 26 14 26s14-15.5 14-26C28 6.268 21.732 0 14 0z" fill="${color}" stroke="#1a1a2e" stroke-width="1.5"/>
    <circle cx="14" cy="14" r="6" fill="#1a1a2e"/>
    <circle cx="14" cy="14" r="4" fill="${color}" opacity="0.8"/>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [28, 40],
    iconAnchor: [14, 40],
    popupAnchor: [0, -40],
  });
}

function FlyToBase({ selectedBase }) {
  const map = useMap();
  useEffect(() => {
    if (selectedBase) {
      map.flyTo([selectedBase.lat, selectedBase.lng], 10, { duration: 1.5 });
    }
  }, [selectedBase, map]);
  return null;
}

export default function MapView({ bases, selectedBase, onBaseSelect }) {
  const { lang, t } = useLanguage();

  return (
    <MapContainer
      center={[30, 30]}
      zoom={3}
      minZoom={2}
      maxZoom={18}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <FlyToBase selectedBase={selectedBase} />
      {bases.map(base => (
        <Marker
          key={base.id}
          position={[base.lat, base.lng]}
          icon={createIcon(base.branch)}
          eventHandlers={{
            click: () => onBaseSelect(base),
          }}
        >
          <Popup className="dark-popup">
            <div className="popup-content">
              <h3 className="popup-title">{base.name[lang]}</h3>
              <p className="popup-country">{base.country[lang]}</p>
              <span className={`popup-branch branch-${base.branch}`}>
                {t.branches[base.branch]}
              </span>
              <p className="popup-desc">{base.description[lang]}</p>
              <p className="popup-coords">
                {base.lat.toFixed(4)}, {base.lng.toFixed(4)}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
