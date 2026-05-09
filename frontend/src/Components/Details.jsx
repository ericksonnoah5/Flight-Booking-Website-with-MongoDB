import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Details({
  flightId,
  economy,
  setEconomy,
  premium,
  setPremium,
  firstclass,
  setFirstclass,
  settotal,
}) {
  const navigate = useNavigate();

  const [origin, getorigin] = useState("");
  const [destination, getdestination] = useState("");
  const [departuretime, getdeparturetime] = useState("");
  const [arrivaltime, getarrivaltime] = useState("");
  const [duration, getduration] = useState("");
  const [aircraft, getaircraft] = useState("");

  const [economycap, geteconomycap] = useState("");
  const [economyava, geteconomyava] = useState("");
  const [economypri, geteconomypri] = useState("");

  const [premiumcap, getpremiumcap] = useState("");
  const [premiumava, getpremiumava] = useState("");
  const [premiumpri, getpremiumpri] = useState("");

  const [firstcap, getfirstcap] = useState("");
  const [firstava, getfirstava] = useState("");
  const [firstpri, getfirstpri] = useState("");

  function FlightInfo() {
    fetch(`http://localhost:8080/flights/${Number(flightId)}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (data == null) {
          alert("Flight not found.");
          return;
        }

        getorigin(data.origin);
        getdestination(data.destination);
        getdeparturetime(data.departureTime);
        getarrivaltime(data.arrivalTime);
        getduration(data.duration);
        getaircraft(data.aircraft);

        geteconomycap(data.seats.economy.capacity);
        geteconomyava(data.seats.economy.available);
        geteconomypri(data.seats.economy.price);

        getpremiumcap(data.seats.premiumEconomy.capacity);
        getpremiumava(data.seats.premiumEconomy.available);
        getpremiumpri(data.seats.premiumEconomy.price);

        getfirstcap(data.seats.firstClass.capacity);
        getfirstava(data.seats.firstClass.available);
        getfirstpri(data.seats.firstClass.price);
      });

      return (
        <>
          <div className="bg-gray-200 text-black rounded-lg p-4 mb-4">
          <h2 className="font-bold mb-4">Flight Information</h2>

          <div className="mb-4">Origin: {origin}</div>
          <div className="mb-4">Destination: {destination}</div>
          <div className="mb-4">Departure: {departuretime}</div>
          <div className="mb-4">Arrival: {arrivaltime}</div>
          <div className="mb-4">Duration: {duration}</div>
          <div className="mb-4">Aircraft: {aircraft}</div>
        </div>

        <div className="bg-gray-200 text-black rounded-lg p-4 mb-4">
          <h2 className="font-bold mb-4">Economy</h2>
          <div className="mb-4">Capacity: {economycap}</div>
          <div className="mb-4">Available: {economyava}</div>
          <div className="mb-4">Price: {economypri}</div>
        </div>

        <div className="bg-gray-200 text-black rounded-lg p-4 mb-4">
          <h2 className="font-bold mb-4">Premium Economy</h2>
          <div className="mb-4">Capacity: {premiumcap}</div>
          <div className="mb-4">Available: {premiumava}</div>
          <div className="mb-4">Price: {premiumpri}</div>
        </div>

        <div className="bg-gray-200 text-black rounded-lg p-4 mb-4">
          <h2 className="font-bold mb-4">First Class</h2>
          <div className="mb-4">Capacity: {firstcap}</div>
          <div className="mb-4">Available: {firstava}</div>
          <div className="mb-4">Price: {firstpri}</div>
        </div>
        </>
      );
  }

  function bookFlight() {
    if (economy == "") {
      setEconomy("0");
    }
    if (premium == "") {
      setPremium("0");
    }
    if (firstclass == "") {
      setFirstclass("0");
    }

    const total =
      Number(economypri) * Number(economy) +
      Number(premiumpri) * Number(premium) +
      Number(firstpri) * Number(firstclass);

    settotal(total);

    if (
      Number(economyava) - Number(economy) >= 0 &&
      Number(premiumava) - Number(premium) >= 0 &&
      Number(firstava) - Number(firstclass) >= 0
    ) {
      navigate("/payment");
    } else {
      alert("Not enough seats available.");
    }
  }

  return (
    <div className="flex items-center bg-[#0B1F3A] min-h-screen justify-center p-50 ">
      <div className="bg-gray-100 w-full max-w-md rounded-2xl p-4 text-center mb-4">
        <h1 className="text-3xl font-bold text-black mb-4">Flight Details</h1>

        <p className="text-black mb-4">
          Choose your seats and book your flight.
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={economy}
            onChange={(e) => setEconomy(e.target.value)}
            placeholder="Number of Economy"
            className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
          />

          <input
            type="text"
            value={premium}
            onChange={(e) => setPremium(e.target.value)}
            placeholder="Number of Premium"
            className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
          />

          <input
            type="text"
            value={firstclass}
            onChange={(e) => setFirstclass(e.target.value)}
            placeholder="Number of First Class"
            className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
          />

          <button
            onClick={bookFlight}
            className="w-full text-white py-4 rounded-lg font-bold mb-4 bg-[#2EC4B6] hover:bg-[#FF9F1C]"
          >
            Book Flight
          </button>
        </div>

        <FlightInfo/>
        
      </div>
    </div>
  );
}
