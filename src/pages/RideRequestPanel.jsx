const RideRequestPanel = ({ rideRequest, onAccept, onReject }) => {
  if (!rideRequest) return null;

  return (
    <div className="w-full bg-white border-t border-gray-100 shadow-2xl rounded-t-3xl p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
        <h2 className="text-lg font-bold tracking-tight text-gray-900">
          New Ride Request
        </h2>
      </div>

      <div className="space-y-3 mb-5">
        <div className="flex items-start gap-3 bg-gray-50 rounded-2xl px-4 py-3">
          <span className="text-gray-400 text-sm mt-0.5">👤</span>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">
              Passenger
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {rideRequest.passengerId}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-green-50 rounded-2xl px-4 py-3">
          <span className="text-green-500 text-sm mt-0.5">📍</span>
          <div>
            <p className="text-xs text-green-600 uppercase tracking-wider font-medium">
              Pickup
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {rideRequest.startLocation?.latitude?.toFixed(5)},{" "}
              {rideRequest.startLocation?.longitude?.toFixed(5)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-red-50 rounded-2xl px-4 py-3">
          <span className="text-red-400 text-sm mt-0.5">🏁</span>
          <div>
            <p className="text-xs text-red-500 uppercase tracking-wider font-medium">
              Drop-off
            </p>
            <p className="text-sm font-semibold text-gray-800">
              {rideRequest.endLocation?.latitude?.toFixed(5)},{" "}
              {rideRequest.endLocation?.longitude?.toFixed(5)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-gray-50 rounded-2xl px-4 py-3">
          <span className="text-gray-400 text-sm mt-0.5">🔖</span>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">
              Booking ID
            </p>
            <p className="text-sm font-mono font-semibold text-gray-800">
              #{rideRequest.bookingId}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onReject}
          className="flex-1 py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 active:scale-95"
        >
          Decline
        </button>
        <button
          onClick={onAccept}
          className="flex-[2] py-3.5 rounded-2xl bg-gray-900 text-white font-semibold text-sm hover:bg-gray-700 transition-all duration-200 active:scale-95 shadow-lg shadow-gray-900/20"
        >
          Accept Ride
        </button>
      </div>
    </div>
  );
};

export default RideRequestPanel;