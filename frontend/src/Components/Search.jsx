import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Search({ setFlightId, loggedIn })
{
    const navigate = useNavigate();

    const [origin, setOrigin] = useState("");
    const [destination, setDestination] = useState("");
    const [date, setDate] = useState("");
    const [flights, setFlights] = useState([]);

    function search() {
        fetch("http://localhost:8080/flights", {
            method: "GET",
        })
        .then((response) => response.json())
        .then((data) => {
            setFlights(data.filter(checkParams));
        })
        .catch((error) => {
            console.error("Error fetching flights: ", error);
        });
    }

    function checkParams(flight) {
        return (flight.origin == origin && flight.destination == destination && flight.departureTime.indexOf(date) >= 0);
    }

    function selectFlight(flight) {
        console.log(loggedIn);
        if(!loggedIn) {
            navigate("/");
        } else
        if (flight.id) {
            setFlightId(flight.id);
            navigate("/details");
        }
    }

    return (
        <div className="flex items-center justify-center p-50 bg-[#0B1F3A] min-h-screen">
            <div className="bg-gray-100 w-full max-w-md rounded-2xl p-4 text-center mb-4">
                <h1 className="text-3xl font-bold text-black mb-4">Search</h1>

                <p className="text-black mb-4">
                    Find Available Flights
                </p>

                <div className="columns-4 space-y-3">
                    <input
                        type="text"
                        value={origin}
                        onChange={(e) => {
                            setOrigin(e.target.value.toUpperCase());
                            if (origin != "ORD") {
                                setDestination("ORD");
                            }
                        }}
                        placeholder="Origin"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <input
                        type="text"
                        value={destination}
                        onChange={(e) => {
                            setDestination(e.target.value.toUpperCase());
                            if (destination != "ORD") {
                                setOrigin("ORD");
                            }
                        }}
                        placeholder="Destination"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <button
                        onClick={ search}
                        className="w-full bg-[#2EC4B6] text-white py-4 rounded-lg font-bold mb-4 hover:bg-[#FF9F1C]"
                    >
                        Search
                    </button>
                </div>

                {flights.map((f) => (
                        <div
                            onClick={ () => selectFlight(f)}
                            className="columns-2 w-full bg-gray-200 text-black text-lg p-4 rounded-lg my-4 hover:bg-[#FF9F1C]" key={f.id}
                        >
                            <p className="text-left">Departure Time: {f.departureTime.substring(11, 16)}</p>
                            <p className="text-left">Date: {f.departureTime.substring(0, 10)}</p>

                            <p className="text-right">Prices From: <strong>${f.seats.economy.price}</strong> </p>
                        </div>
                    ))}  
            </div>
        </div>
    );
}