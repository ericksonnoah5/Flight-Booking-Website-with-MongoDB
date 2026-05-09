import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Payment({ flightId, finalTotal, premium, economy, firstClass }) {
    const navigate = useNavigate();

    const [passengers, setPassengers] = useState([]);

    const [submitted, setSubmitted] = useState(0);
    const [passengersDone, setPassengersDone] = useState(0);
    const [paymentDone, setPaymentDone] = useState(0);

    const [confirmationNumber, setConfirmationNumber] = useState(0);
    const [cardNumber, setCardNumber] = useState("");
    const [expDate, setExpDate] = useState("");
    const [secCode, setSecCode] = useState("");

    function book() {
        setPassengers(passengers)
        console.log("Price: $" + finalTotal);
        const newBooking = {
            passengers: passengers,
            totalAmount: finalTotal,
            flightId: flightId,
            seatsBooked: {
                economy: economy,
                premiumEconomy: premium,
                firstClass: firstClass,
            },
            createdAt: new Date().toString(),
        };

        fetch("http://localhost:8080/bookings", {
            method: "POST",
            body: JSON.stringify(newBooking),
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then((res) => {
                return res.json();
            })
            .then((data) => {
                setConfirmationNumber(data.confirmationNumber);
            });
    }

    function submitPassengers(){
        var full = 1;

        function checkFull(value, index, array) {
            if (value.firstName == "" || value.lastName == "") {
                full = 0;
            }
        }

        passengers.forEach(checkFull);

        if(full == 1) {
            setPassengers(passengers);
            setPassengersDone(1);
        }
    }

    function PassengerForm({index}) {
        
        if  (index < Number(economy) + Number(premium)+ Number(firstClass)) {
            const [pFirstName, setPFirstName] = useState("");
            const [pLastName, setPLastName] = useState("");

            passengers[index] = {
                firstName:pFirstName,
                lastName:pLastName,
            };

            return (
                <>
                    <h2 className="font-bold">
                        Passenger {index + 1}
                    </h2>

                    {index == 0 && <p>(Use this passenger's last name to look up your booking)</p>}

                    <input
                        type="text"
                        value={passengers[index].firstName}
                        onChange={(e) => setPFirstName(e.target.value)}
                        placeholder="First Name"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <input
                        type="text"
                        value={passengers[index].lastName}
                        onChange={(e) => setPLastName(e.target.value)}
                        placeholder="Last Name"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <PassengerForm index={index + 1}/>

                </>
            )
        } else {
            return (
                <br></br>
            );
        }
    }

    function validateCard() {
        if(cardNumber.length == 16 && expDate.length == 5 && secCode.length == 3) {
            setPaymentDone(1);
            book();
            setSubmitted(1);
        }
    }

    return (
        <div className="flex items-center bg-[#0B1F3A] justify-center p-50 min-h-screen">
            <div className="bg-gray-100 w-full max-w-md rounded-2xl p-4 text-center mb-4">
                <h1 className="text-3xl font-bold text-black mb-4">Checkout</h1>

                <div className="space-y-3">

                    {passengersDone == 0 && <>
                        <p className="text-black mb-4">
                            Enter Passenger Details
                        </p>

                        <PassengerForm index={0}/>

                        <button
                            onClick={submitPassengers}
                            className="w-full text-white py-4 rounded-lg font-bold mb-4 bg-[#2EC4B6] hover:bg-[#FF9F1C]"
                        >
                            Submit Passenger Details
                        </button>
                    </>}

                    {passengersDone == 1 && paymentDone == 0 && <>
                        <p className="text-black mb-4">
                            Enter Payment Information
                        </p>

                        <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="Card Number"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                        />

                        <input
                        type="text"
                        value={expDate}
                        onChange={(e) => setExpDate(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                        />

                        <input
                        type="text"
                        value={secCode}
                        onChange={(e) => setSecCode(e.target.value)}
                        placeholder="Security Code"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                        />

                        <button
                            onClick={validateCard}
                            className="w-full text-white py-4 rounded-lg font-bold mb-4 bg-[#2EC4B6] hover:bg-[#FF9F1C]"
                        >
                            Purchase
                        </button>
                    
                    </>}

                    {submitted == 1 && <>
                    
                    <h1 className="text-3xl font-bold text-black mb-4">Confirmation Number: {confirmationNumber}</h1>
                    <button
                            onClick={() => navigate("/lookup")}
                            className="w-full text-white py-4 rounded-lg font-bold mb-4 bg-[#2EC4B6] hover:bg-[#FF9F1C]"
                        >
                            Search Bookings
                        </button>
                    </>}

                </div>
            </div>
        </div>
    );
}