import { useRef } from "react";

const RideActivePanel = ({ otpInput, setOtpInput, onStartRide, onEndRide }) => {
  const inputRefs = useRef([]);

  const handleOtpChange = (e, i) => {
    const val = e.target.value;
    if (!/^[0-9]?$/.test(val)) return;

    const newOtp = otpInput.substring(0, i) + val + otpInput.substring(i + 1);
    setOtpInput(newOtp);

    if (val && i < 5) {
      inputRefs.current[i + 1]?.focus();
    }
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace" && !otpInput[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
  };

  const isOtpComplete = otpInput.length === 6 && !/\s/.test(otpInput);

  return (
    <div className="w-full bg-white border-t border-gray-100 shadow-2xl rounded-t-3xl p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
        <h2 className="text-lg font-bold tracking-tight text-gray-900">
          Ride Accepted
        </h2>
      </div>
      <p className="text-sm text-gray-400 mb-6 ml-6">
        Head to pickup · Verify OTP to start
      </p>

      {/* OTP Section */}
      <div className="mb-6">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-3">
          Enter OTP from passenger
        </p>
        <div className="flex gap-2 justify-between">
          {[...Array(6)].map((_, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              maxLength="1"
              type="text"
              inputMode="numeric"
              value={otpInput[i] || ""}
              className={`w-12 h-14 text-center border-2 rounded-xl text-xl font-bold transition-all duration-150 outline-none
                ${otpInput[i]
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 bg-gray-50 text-gray-700"
                }
                focus:border-blue-500 focus:bg-white focus:text-gray-900`}
              onChange={(e) => handleOtpChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onStartRide}
          disabled={!isOtpComplete}
          className={`flex-[2] py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 active:scale-95 shadow-lg
            ${isOtpComplete
              ? "bg-gray-900 text-white hover:bg-gray-700 shadow-gray-900/20"
              : "bg-gray-100 text-gray-400 shadow-none cursor-not-allowed"
            }`}
        >
          Start Ride
        </button>
        <button
          onClick={onEndRide}
          className="flex-1 py-3.5 rounded-2xl border-2 border-red-200 text-red-500 font-semibold text-sm hover:bg-red-50 hover:border-red-300 transition-all duration-200 active:scale-95"
        >
          End
        </button>
      </div>
    </div>
  );
};

export default RideActivePanel;