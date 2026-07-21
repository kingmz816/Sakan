import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { RecenterIcon } from "./icons";

const BAHRAIN_CENTER = [26.0667, 50.5577];
const DEFAULT_ZOOM = 11;
const MIN_ZOOM = 9;
const PRICE_LABEL_ZOOM = 14;
// Roughly Bahrain's coastline + a small margin — panning/zooming can't wander
// meaningfully past this, and it can't be zoomed out to see the whole world.
const BAHRAIN_BOUNDS = [
  [25.5, 50.2],
  [26.4, 50.9],
];

const pinIcon = (listing, showPrice) =>
  L.divIcon({
    className: "map-pin-icon",
    html: showPrice
      ? `<div class="map-pin${listing.verified ? " verified" : ""}"><span class="map-pin-price">${listing.price_bhd} BD</span></div>`
      : `<div class="map-pin-plain${listing.verified ? " verified" : ""}"></div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });

function ZoomWatcher({ onZoomChange }) {
  useMapEvents({
    zoomend: (e) => onZoomChange(e.target.getZoom()),
  });
  return null;
}

function MapRefSetter({ onMap }) {
  const map = useMap();
  useEffect(() => { onMap(map); }, [map, onMap]);
  return null;
}

export default function MapView({ listings }) {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const mapRef = useRef(null);
  const showPrices = zoom >= PRICE_LABEL_ZOOM;

  const handleRecenter = () => {
    mapRef.current?.setView(BAHRAIN_CENTER, DEFAULT_ZOOM);
  };

  return (
    <div className="map-wrap">
      <MapContainer
        center={BAHRAIN_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={MIN_ZOOM}
        maxBounds={BAHRAIN_BOUNDS}
        maxBoundsViscosity={1.0}
        style={{ height: "100%", width: "100%" }}
      >
        <ZoomWatcher onZoomChange={setZoom} />
        <MapRefSetter onMap={(map) => (mapRef.current = map)} />
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png?lang=en"
        />
        {listings.map((l) => (
          <Marker key={l.id} position={[l.latitude, l.longitude]} icon={pinIcon(l, showPrices)}>
            <Popup>
              <strong>{l.title}</strong><br />
              {l.price_bhd} BHD/mo — {l.bedrooms} BR<br />
              <button className="btn-outline" style={{ marginTop: 6 }} onClick={() => navigate(`/listing/${l.id}`)}>
                View listing
              </button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <button className="map-recenter-btn" onClick={handleRecenter} aria-label="Recenter map on Bahrain">
        <RecenterIcon />
      </button>
    </div>
  );
}

export { MapView };
