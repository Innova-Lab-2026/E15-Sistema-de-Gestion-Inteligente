import { type LatLngExpression, Icon } from "leaflet";
import { useMap, MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LocateFixed } from "lucide-react";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Configurar rutas de los íconos de Leaflet
delete (Icon.Default.prototype as unknown as {
  _getIconUrl?: () => string;
})._getIconUrl;

Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function ReturnToLocation({ position }: { position: LatLngExpression }) {
  const map = useMap();

  return (
    <div className="leaflet-top leaflet-left">
      <div className="leaflet-control leaflet-bar translate-y-[80px]">
        <button
          type="button"
          onClick={() => map.setView(position, 16, { animate: true })}
          title="Volver a la ubicación"
          aria-label="Volver a la ubicación"
          className="flex items-center justify-center w-[30px] h-[30px] bg-white text-primary-gray hover:bg-background-gray cursor-pointer"
        >
          <LocateFixed size={18} />
        </button>
      </div>
    </div>
  );
}

export default function MapLocation({
  position,
  scrollWheelZoom = false,
}: {
  position: LatLngExpression;
  scrollWheelZoom?: boolean;
}) {
  return (
    <MapContainer
      center={position}
      zoom={16}
      className="m-auto font-sans z-10 h-full w-full"
      scrollWheelZoom={scrollWheelZoom}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>Ubicación del establecimiento</Popup>
      </Marker>
      <ReturnToLocation position={position} />
    </MapContainer>
  );
}
