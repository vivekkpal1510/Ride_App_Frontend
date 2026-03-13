import { useState, useEffect, useRef, useContext } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";
import { Client } from "@stomp/stompjs";
import BookingCard from "./BookingCard.jsx";
import DriverCard from "./DriverCard.jsx";

const LocationMarker = ({ setPickup, setDrop, mode }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      if (mode === "pickup") {
        setPickup(`${lat}, ${lng}`);
      } else {
        setDrop(`${lat}, ${lng}`);
      }
    },
  });
  return null;
};

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [position, setPosition] = useState(null);
  const [price, setPrice] = useState(null);
  const [mode, setMode] = useState("pickup");
  const [ride, setRide] = useState(null);
  const [isBooked, setIsBooked] = useState(false);

  const { user } = useContext(UserDataContext);
  const clientRef = useRef(null);
  
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const coords = [pos.coords.latitude, pos.coords.longitude];
      setPosition(coords);
    });
  }, []);

  useEffect(() => {
    initializeWebSocket();
    return () => {
      if (clientRef.current) clientRef.current.deactivate();
    };
  }, []);

  const initializeWebSocket = () => {
    const client = new Client({
      brokerURL: import.meta.env.VITE_BROKER_URL,
      onConnect: () => {
        console.log("Connected to Ride WebSocket");
        client.subscribe(`/topic/response/${user.id}`, (message) => {
          const rideData = JSON.parse(message.body);
          console.log("Ride Response Received:", rideData);
          setRide(rideData);
        });
      },
      onWebSocketError: (error) => console.error("WebSocket error:", error),
      onStompError: (error) => console.error("STOMP error:", error),
      onDisconnect: () => console.log("Disconnected"),
    });
    client.activate();
    clientRef.current = client;
  };


  const handleprice = async (e) => {
    e.preventDefault();
    const params = {
      passengerId: user?.id || 1,
      startLatitude: Number(pickup.split(",")[0].trim()),
      startLongitude: Number(pickup.split(",")[1].trim()),
      endLatitude: Number(drop.split(",")[0].trim()),
      endLongitude: Number(drop.split(",")[1].trim()),
    };
    try {
      const response = await axios.get(import.meta.env.VITE_BOOKING_PRICE_URL, { params });
      setPrice(response.data);
    } catch (err) {
      console.error("Price Error:", err);
    }
  };


  const handlebook = async (e) => {
    e.preventDefault();
    const bookingData = {
      passengerId: user?.id ?? 1,
      startLocation: {
        latitude: Number(pickup.split(",")[0].trim()),
        longitude: Number(pickup.split(",")[1].trim()),
      },
      endLocation: {
        latitude: Number(drop.split(",")[0].trim()),
        longitude: Number(drop.split(",")[1].trim()),
      },
    };
    try {
      const response = await axios.post(import.meta.env.VITE_BOOKING_URL, bookingData);
      if (response.data) setIsBooked(true);
    } catch (err) {
      console.error("Booking Error:", err);
    }
  };

  if (!position) {
    return <div>Getting location...</div>;
  }

  return (
    <div className="flex min-h-screen flex-col">

      <img
        className="w-16 mb-6"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
        alt=""
      />

      <div className="px-4 pb-4">
        {!ride && <BookingCard
          pickup={pickup}
          drop={drop}
          price={price}
          isBooked={isBooked}
          ride={ride}
          mode={mode}
          setRide={setRide}
          setMode={setMode}
          setPickup={setPickup}
          setDrop={setDrop}
          handleprice={handleprice}
          handlebook={handlebook}
        />}

        {ride && <DriverCard ride={ride} />}

      </div>

      <MapContainer center={position} zoom={15} className="h-[500px] w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker setPickup={setPickup} setDrop={setDrop} mode={mode} />
        {pickup && <Marker position={pickup.split(",").map(Number)} />}
        {drop && <Marker position={drop.split(",").map(Number)} />}
      </MapContainer>

    </div>
  );
};

export default Home;