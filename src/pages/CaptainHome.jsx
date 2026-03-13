import { useState, useEffect, useRef, useContext } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { Client } from "@stomp/stompjs";
import { CaptainDataContext } from "../context/CaptainContext.jsx";
import RideRequestPanel from "./RideRequestPanel.jsx";
import RideActivePanel from "./RideActivePanel.jsx";

const CaptainHome = () => {
  const { captain } = useContext(CaptainDataContext);

  const [position, setPosition] = useState(null);
  const [lastSentLocation, setLastSentLocation] = useState(null);
  const [rideRequest, setRideRequest] = useState(null);
  const [ride, setRide] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [otpInput, setOtpInput] = useState("");

  const clientRef = useRef(null);

  // DISTANCE CALCULATION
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
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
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
    } catch (error) {
      console.error("Location update failed", error);
    }
  };

  useEffect(() => {
    const client = new Client({
      brokerURL: import.meta.env.VITE_BROKER_URL,
      onConnect: () => {
        client.subscribe("/topic/rideRequest", (message) => {
          setRideRequest(JSON.parse(message.body));
        });
      },
      onWebSocketError: (err) => console.error("WebSocket error:", err),
      onStompError: (err) => console.error("STOMP error:", err),
    });

    client.activate();
    clientRef.current = client;

    return () => client.deactivate();
  }, []);

  // ACCEPT RIDE
  const acceptRide = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${import.meta.env.VITE_BOOKING_PRICE_URL}/${rideRequest.bookingId}`,
        { status: "SCHEDULED", driverId: captain?.id || 1 }
      );
      setBookingId(rideRequest.bookingId);
      setRide(true);
      setRideRequest(null);
    } catch (error) {
      console.error("Error accepting ride:", error);
    }
  };

  const rejectRide = () => {
    setRideRequest(null);
  };

  const handleStartRide = async () => {
    try {
      const res = await axios.post(import.meta.env.VITE_OTP_VERIFY_URL, {
        bookingId,
        otp: otpInput,
      });
      if (res.data === true) {
        console.log("Ride started successfully");
      } else {
        console.error("Invalid OTP — re-enter");
      }
    } catch (error) {
      console.error("Error starting ride:", error);
    }
  };

  const handleEndRide = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_END_RIDE_URL}/${bookingId}`);
      setRide(false);
      setBookingId(null);
      setOtpInput("");
    } catch (error) {
      console.error("Error ending ride:", error);
    }
  };

  if (!position) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-gray-900 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500 font-medium">
            Acquiring location…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-gray-50 relative">
      {/* Top Bar */}
      <div className="absolute top-4 left-4 z-[1000] bg-white rounded-2xl shadow-lg px-4 py-2 flex items-center gap-2">
        <img
          className="w-8 h-8 object-contain"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
          alt="logo"
        />
        <span className="text-sm font-bold text-gray-900 tracking-tight">
          Captain
        </span>
        <span className="w-2 h-2 rounded-full bg-green-500 ml-1" />
      </div>

      {/* MAP */}
      <MapContainer center={position} zoom={16} className="flex-1 w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} />
        {rideRequest?.startLocation && (
          <Marker
            position={[
              rideRequest.startLocation.latitude,
              rideRequest.startLocation.longitude,
            ]}
          />
        )}
        {rideRequest?.endLocation && (
          <Marker
            position={[
              rideRequest.endLocation.latitude,
              rideRequest.endLocation.longitude,
            ]}
          />
        )}
      </MapContainer>

      {rideRequest && !ride && (
        <RideRequestPanel
          rideRequest={rideRequest}
          onAccept={acceptRide}
          onReject={rejectRide}
        />
      )}

      {ride && (
        <RideActivePanel
          otpInput={otpInput}
          setOtpInput={setOtpInput}
          onStartRide={handleStartRide}
          onEndRide={handleEndRide}
        />
      )}
    </div>
  );
};

export default CaptainHome;