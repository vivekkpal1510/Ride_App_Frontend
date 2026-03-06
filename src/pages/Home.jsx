import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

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
  const [position, setPosition] = useState([28.6139, 77.209]); // default Delhi
  const [mode, setMode] = useState("pickup");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
       console.log("Current position:", position);
      setPosition([pos.coords.latitude, pos.coords.longitude]);
    });
    console.log("Current position:", position);
  }, []);

  const handleBook = () => {
    console.log("Ride booked:", pickup, drop);
  };

  return (
    <div className = "flex min-h-screen flex-col">

      {/* Inputs */}
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Where to?</h1>
        <div className="text-1xl font-bold mb-1">pickup 🟢  </div>
        <input
          value={pickup}
          onFocus={() => setMode("pickup")}
          className="bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full "
          placeholder="Pickup location (click map)"
          readOnly
        />
        <div className="text-1xl font-bold mb-1">drop 🔴 </div>
        <input
          value={drop}
          onFocus={() => setMode("drop")}
          className="bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full  "
          placeholder="Drop location (click map)"
          readOnly
        />

        <button
          onClick={handleBook}
          className="bg-black text-white px-6 py-2 ubder rounded-md"
        >
          Book Ride
        </button>
      </div>

      {/* Map */}
      <MapContainer
        center={position}
        zoom={15}
        className="h-[500px] w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker
          setPickup={setPickup}
          setDrop={setDrop}
          mode={mode}
        />
        {pickup && <Marker position={pickup.split(",").map(Number)} />}
        {drop && <Marker position={drop.split(",").map(Number)} />}
      </MapContainer>
    </div>
  );
};

export default Home;