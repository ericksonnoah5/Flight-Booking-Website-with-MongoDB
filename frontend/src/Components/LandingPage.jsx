import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center p-50 bg-[#0B1F3A] min-h-screen">
      <div className="bg-white w-full max-w-md rounded-2xl p-4 text-center mb-4 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0B1F3A] mb-4">
          Flight Booking
        </h1>

        <p className="text-gray-700 mb-4">
          Search flights, choose your seats, and view your booking confirmation.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => navigate("/lookup")}
            className="w-full text-white py-4 rounded-lg font-bold mb-4 bg-[#2EC4B6] hover:bg-[#FF9F1C]"
          >
              Search Bookings
          </button>
      
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-[#2EC4B6] text-white py-4 rounded-lg font-bold mb-4 hover:bg-[#28afa3]"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="w-full bg-[#FF9F1C] text-white py-4 rounded-lg mb-4 font-bold hover:bg-[#e88f17]"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}
