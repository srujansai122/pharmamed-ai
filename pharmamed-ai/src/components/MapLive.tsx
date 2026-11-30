
"use client";

import L from "leaflet";
import type { LatLngExpression } from "leaflet";
import {
  MapContainer,
  Marker,
  TileLayer,
  Popup,
  useMap,
  Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

interface ILocation {
  latitude: number;
  longitude: number;
}

interface IProps {
  userLocation: ILocation | null;
  deliveryBoyLocation: ILocation | null;
}

// Customer Icon
const userIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/128/3010/3010995.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35]
});

// Delivery Partner Icon
const deliveryBoyIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/128/2981/2981522.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35]
});

function MapUpdater({ center }: { center: LatLngExpression }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 14);
  }, [center, map]);

  return null;
}

const MapLive = ({
  userLocation,
  deliveryBoyLocation
}: IProps) => {

  const center: LatLngExpression = deliveryBoyLocation
    ? [
        deliveryBoyLocation.latitude,
        deliveryBoyLocation.longitude
      ]
    : userLocation
    ? [
        userLocation.latitude,
        userLocation.longitude
      ]
    : [17.4750, 78.0074];

  // Route between delivery partner and customer
  const line: LatLngExpression[] | null =
    userLocation && deliveryBoyLocation
      ? [
          [
            deliveryBoyLocation.latitude,
            deliveryBoyLocation.longitude
          ],
          [
            userLocation.latitude,
            userLocation.longitude
          ]
        ]
      : null;

  return (
    <div className="
      relative
      isolate
      w-full
      h-[350px]
      sm:h-[400px]
      lg:h-[450px]
      rounded-2xl
      overflow-hidden
      border
      border-gray-200
      shadow-lg
      z-0
    ">

      <MapContainer
        center={center}
        zoom={14}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ zIndex: 0 }}
      >

  
        <MapUpdater center={center} />

    
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

       
        {userLocation && (
          <Marker
            position={[
              userLocation.latitude,
              userLocation.longitude
            ]}
            icon={userIcon}
          >
            <Popup>
              <div className="font-semibold text-gray-800">
                Customer Location
              </div>
            </Popup>
          </Marker>
        )}

        {/* Delivery Partner Marker */}
        {deliveryBoyLocation && (
          <Marker
            position={[
              deliveryBoyLocation.latitude,
              deliveryBoyLocation.longitude
            ]}
            icon={deliveryBoyIcon}
          >
            <Popup>
              <div className="font-semibold text-gray-800">
                Delivery Partner Location
              </div>
            </Popup>
          </Marker>
        )}

        {/* Route Line */}
        {line && (
          <Polyline
            positions={line}
            pathOptions={{
              color: "#2563eb",
              weight: 5,
              opacity: 0.8,
              dashArray: "10, 10"
            }}
          />
        )}

      </MapContainer>
    </div>
  );
};

export default MapLive;
