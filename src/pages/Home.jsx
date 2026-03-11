import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import axios from 'axios';
import { useContext } from "react";
import { UserDataContext } from "../context/UserContext";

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
  const { user } = useContext(UserDataContext);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      console.log("Current position:", position);
      setPosition([pos.coords.latitude, pos.coords.longitude]);
    });
    console.log("Current position:", position);
  }, []);
  
  const handleprice = async (e) => {
    e.preventDefault();

    const params = {
      passengerId: user?.id||1,
      startLatitude: Number(pickup.split(",")[0].trim()),
      startLongitude: Number(pickup.split(",")[1].trim()),
      endLatitude: Number(drop.split(",")[0].trim()),
      endLongitude: Number(drop.split(",")[1].trim()),
    };

    try {
      console.log("Sending params:", params);

      const response = await axios.get(
        import.meta.env.VITE_BOOKING_PRICE_URL,
        { params }
      );

      setPrice(response.data);
      console.log("price", response.data);

    } catch (err) {
      console.error("Booking Error:", err);
    }
  };
  const handlebook = async (e) => {
    e.preventDefault();
    
const bookingData = {
  passengerId: user?.id ?? 1,

  startLocation: {
    latitude: Number(pickup.split(",")[0].trim()),
    longitude: Number(pickup.split(",")[1].trim())
  },

  endLocation: {
    latitude: Number(drop.split(",")[0].trim()),
    longitude: Number(drop.split(",")[1].trim())
  }
};
    try {
      const response = await axios.post(
        import.meta.env.VITE_BOOKING_URL,
        bookingData
      );
    }
    catch (err) {
      console.error("Booking Error:", err);
    };


  } 
  if (!position) {
    return <div>Getting location...</div>;
  }
  return (
    <div className="flex min-h-screen flex-col">
      <img className='w-16 mb-10'
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
            alt=""
          />
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Where to?</h1>

        <div className="text-1xl font-bold mb-1">pickup 🟢</div>
        <input
          value={pickup}
          onFocus={() => setMode("pickup")}
          className="bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full"
          placeholder="Pickup location (click map)"
          readOnly
        />

        <div className="text-1xl font-bold mb-1">drop 🔴</div>
        <input
          value={drop}
          onFocus={() => setMode("drop")}
          className="bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full"
          placeholder="Drop location (click map)"
          readOnly
        />

        {/* GET PRICE BUTTON */}
        {price === null && (
          <button
            onClick={handleprice}
            className="bg-black text-white px-6 py-2 rounded-md"
          >
            Get Price
          </button>
        )}

        {/* SHOW PRICE + BOOK RIDE */}
        {price !== null && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold mb-3">
              Ride Price: ₹{price}
            </h2>

            <button
              onClick={handlebook}
              className="bg-green-600 text-white px-6 py-2 rounded-md"
            >
              Book Ride
            </button>
          </div>
        )}
      </div>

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
}
export default Home;