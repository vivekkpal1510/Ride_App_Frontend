const DriverCard = ({ ride }) => (
  <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden mb-4">

    <div className="bg-black text-white px-5 py-4 flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center text-xl font-bold shrink-0">
        {ride.driverName?.charAt(0)?.toUpperCase() ?? "D"}
      </div>
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wide">Your Driver</p>
        <p className="text-lg font-semibold">{ride.driverName ?? "—"}</p>
      </div>
    </div>

    <div className="px-5 py-4 grid grid-cols-2 gap-4">

      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase tracking-wide mb-1">Plate Number</span>
        <span className="text-sm font-bold tracking-widest bg-yellow-100 border border-yellow-300 rounded px-2 py-1 text-center">
          {ride.plateNumber ?? "—"}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase tracking-wide mb-1">Number</span>
        <span className="text-sm font-semibold text-gray-800 capitalize">
          🎨 {ride.phoneNumber ?? "—"}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase tracking-wide mb-1">Car</span>
        <span className="text-sm font-semibold text-gray-800">
          {ride.carBrand ?? "—"}
          {ride.carModel ?? ""}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-xs text-gray-400 uppercase tracking-wide mb-1">otp</span>
        <span className="text-sm font-semibold text-gray-800">
          {ride.otp ?? "—"}
        </span>
      </div>

    </div>

    <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
      Your driver is on the way! Please wait at your pickup location.
    </div>

  </div>
);
export default DriverCard;