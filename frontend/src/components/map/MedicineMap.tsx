import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
const customIcon = new Icon({
  iconUrl: '/placeholder.svg',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface MedicineLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'available' | 'requested' | 'accepted';
  urgency?: 'low' | 'medium' | 'high';
  expiryDays: number;
}

interface MedicineMapProps {
  medicines: MedicineLocation[];
  center: [number, number];
  zoom?: number;
  onMarkerClick?: (medicineId: string) => void;
  className?: string;
}

const MapContent = ({ 
  medicines, 
  center, 
  zoom, 
  onMarkerClick,
  createCustomMarker,
}: { 
  medicines: MedicineLocation[];
  center: [number, number];
  zoom: number;
  onMarkerClick?: (medicineId: string) => void;
  createCustomMarker: (medicine: MedicineLocation) => Icon;
}) => {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  
  return (
    <>
      {medicines.map((medicine) => (
        <Marker
          key={medicine.id}
          position={[medicine.lat, medicine.lng]}
          icon={createCustomMarker(medicine)}
          eventHandlers={{
            click: () => onMarkerClick?.(medicine.id),
          }}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold text-sm">{medicine.name}</h3>
              <p className="text-xs text-muted-foreground">
                Status: <span className="capitalize font-medium">{medicine.status}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Expires in: <span className={`font-medium ${medicine.expiryDays <= 30 ? 'text-destructive' : ''}`}>
                  {medicine.expiryDays} days
                </span>
              </p>
              {medicine.urgency && (
                <p className="text-xs text-muted-foreground">
                  Priority: <span className="capitalize font-medium">{medicine.urgency}</span>
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

export const MedicineMap = ({ 
  medicines, 
  center, 
  zoom = 13, 
  onMarkerClick,
  className = "h-96 w-full rounded-lg overflow-hidden"
}: MedicineMapProps) => {
  const getMarkerColor = (medicine: MedicineLocation) => {
    if (medicine.status !== 'available') return '#6b7280'; // gray for unavailable
    if (medicine.expiryDays <= 30) return '#ef4444'; // red for urgent
    if (medicine.urgency === 'high') return '#f97316'; // orange for high priority
    if (medicine.urgency === 'medium') return '#eab308'; // yellow for medium priority
    return '#22c55e'; // green for normal
  };

  const createCustomMarker = (medicine: MedicineLocation) => {
    const color = getMarkerColor(medicine);
    
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.5 0C5.6 0 0 5.6 0 12.5c0 10.9 12.5 28.5 12.5 28.5s12.5-17.6 12.5-28.5C25 5.6 19.4 0 12.5 0z" fill="${color}"/>
          <circle cx="12.5" cy="12.5" r="6" fill="white"/>
          <text x="12.5" y="17" text-anchor="middle" fill="${color}" font-size="12" font-weight="bold">M</text>
        </svg>
      `)}`,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });
  };

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapContent 
          medicines={medicines}
          center={center}
          zoom={zoom}
          onMarkerClick={onMarkerClick}
          createCustomMarker={createCustomMarker}
        />
      </MapContainer>
    </div>
  );
};