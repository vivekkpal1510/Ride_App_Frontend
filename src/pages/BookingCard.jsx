const BookingCard = ({
  pickup, drop, price, isBooked, ride,
  mode, setMode, setPickup, setDrop,
  handleprice, handlebook
}) => (
  <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-5 mb-4">
    <h1 className="text-2xl font-bold mb-4">Where to?</h1>

    <div className="text-sm font-bold mb-1">pickup 🟢</div>
    <input
      value={pickup}
      onFocus={() => setMode("pickup")}
      className="bg-[#eeeeee] mb-4 rounded px-4 py-2 border w-full text-sm"
      placeholder="Pickup location (click map)"
      readOnly
    />

    <div className="text-sm font-bold mb-1">drop 🔴</div>
    <input
      value={drop}
      onFocus={() => setMode("drop")}
      className="bg-[#eeeeee] mb-4 rounded px-4 py-2 border w-full text-sm"
      placeholder="Drop location (click map)"
      readOnly
    />

    {price === null && !isBooked && (
      <button
        onClick={handleprice}
        className="w-full bg-black text-white px-6 py-2 rounded-xl font-semibold mt-1"
      >
        Get Price
      </button>
    )}

    {price !== null && !isBooked && (
      <div className="mt-1">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">Estimated Fare</span>
          <span className="text-xl font-bold">₹{price}</span>
        </div>
        <button
          onClick={handlebook}
          className="w-full bg-green-600 text-white px-6 py-2 rounded-xl font-semibold"
        >
          Book Ride
        </button>
      </div>
    )}

    {isBooked && !ride && (
      <div className="mt-3 p-3 bg-yellow-50 border border-yellow-300 rounded-xl text-yellow-800 text-sm flex items-center gap-2">
        <span>⏳</span>
        Looking for a driver nearby...
      </div>
    )}

    {isBooked && ride && (
      <div className="mt-3 p-3 bg-green-50 border border-green-300 rounded-xl text-green-800 text-sm flex items-center gap-2">
        Ride confirmed! Driver is on the way.
      </div>
    )}
  </div>
);

export default BookingCard;