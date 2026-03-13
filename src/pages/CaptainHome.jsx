import { useState, useEffect, useRef, useContext } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { Client } from "@stomp/stompjs";
import { CaptainDataContext } from "../context/CaptainContext.jsx";


const CaptainHome = () => {
  const { captain } = useContext(CaptainDataContext);
  const [position, setPosition] = useState(null);
  const [lastSentLocation, setLastSentLocation] = useState(null);
  const [rideRequest, setRideRequest] = useState(null);
  const clientRef = useRef(null);
  // distance calculation
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };
  // LOCATION UPDATE
  useEffect(() => {
    const interval = setInterval(() => {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setPosition([lat, lng]);
        if (!captain?.id) return;
        if (!lastSentLocation) {
          sendLocation(lat, lng);
          setLastSentLocation({ lat, lng });
          return;
        }
        const distance = getDistance(
          lastSentLocation.lat,
          lastSentLocation.lng,
          lat,
          lng
        );
        if (distance >= 10) {
          sendLocation(lat, lng);
          setLastSentLocation({ lat, lng });
        }
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [lastSentLocation, captain]);
  const sendLocation = async (lat, lng) => {
    try {
      await axios.post(import.meta.env.VITE_UPDATE_CAPTION_LOCATION, {
        driverId: captain.id,
        latitude: lat,
        longitude: lng,
      });
      console.log("Location updated:", lat, lng);
    } catch (error) {
      console.error("Location update failed", error);
    }
  };
  // WEBSOCKET INITIALIZE
  const initializeWebSocket = () => {
    const client = new Client({
      brokerURL: import.meta.env.VITE_BROKER_URL,
      onConnect: () => {
        console.log("Connected to Ride WebSocket");
        client.subscribe("/topic/rideRequest", (message) => {
          const ride = JSON.parse(message.body);
          console.log("New Ride Request:", ride);
          setRideRequest(ride);
        });
      },
      onWebSocketError: (error) => console.error("WebSocket error:", error),
      onStompError: (error) => console.error("STOMP error:", error),
      onDisconnect: () => console.log("Disconnected"),
    });
    client.activate();
    clientRef.current = client;
  };
  // start websocket
  useEffect(() => {
    initializeWebSocket();
    return () => {
      if (clientRef.current) {
        clientRef.current.deactivate();
      }
    };
  }, []);
    // ACCEPT RIDE
const acceptRide = async (e) => {
  e.preventDefault();

  const rideResponse = {
    status: "SCHEDULED",
    driverId: captain?.id||1,
  };

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BOOKING_PRICE_URL}/${rideRequest.bookingId}`,
      rideResponse
    );

    console.log("Ride accepted:", response.data);
    setRideRequest(null);

  } catch (error) {
    console.error("Error accepting ride:", error);
  }
};
  // REJECT RIDE
  const rejectRide = () => {
    if (!clientRef.current || !rideRequest) return;
    console.log("Ride rejected");
    setRideRequest(null);
  };

  if (!position) {
    return <div>Getting location...</div>;
  }
  return (
    <div className="h-screen w-full">
      <img
        className="w-16 mb-10"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
        alt=""
      />
      <MapContainer center={position} zoom={16} className="h-[500px] w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {/* Captain Location */}
        <Marker position={position} />
        {/* Pickup Marker */}
        {rideRequest && rideRequest.startLocation && (
          <Marker
            position={[
              rideRequest.startLocation.latitude,
              rideRequest.startLocation.longitude,
            ]}
          />
        )}
        {/* Drop Marker */}
        {rideRequest && rideRequest.endLocation && (
          <Marker
            position={[
              rideRequest.endLocation.latitude,
              rideRequest.endLocation.longitude,
            ]}
          />
        )}
      </MapContainer>
      {rideRequest && (
        <div className="fixed bottom-10 left-0 right-0 mx-auto w-[90%] bg-white shadow-lg p-5 rounded-xl">
          <h2 className="text-xl font-bold mb-2">New Ride Request</h2>
          <p>
            <b>Passenger ID:</b> {rideRequest.passengerId}
          </p>
          <p>
            <b>Pickup:</b>{" "}
            {rideRequest.startLocation?.latitude},{" "}
            {rideRequest.startLocation?.longitude}
          </p>
          <p>
            <b>Drop:</b>{" "}
            {rideRequest.endLocation?.latitude},{" "}
            {rideRequest.endLocation?.longitude}
          </p>
          <p>
            <b>Booking ID:</b> {rideRequest.bookingId}
          </p>
          <div className="flex gap-4 mt-4">
            <button
              onClick={acceptRide}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Accept
            </button>
            <button
              onClick={rejectRide}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default CaptainHome;