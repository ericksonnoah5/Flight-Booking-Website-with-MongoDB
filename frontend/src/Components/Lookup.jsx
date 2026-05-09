import { useState } from "react";

export default function Lookup() {
  const [confirmationNumber, getconfirmationNumber] = useState("");
  const [firstName, getfirstName] = useState("");
  const [lastName, getlastName] = useState("");
  const [totalAmount, gettotalAmount] = useState("");
  const [economy, geteconomy] = useState("");
  const [premiumEconomy, getpremiumEconomy] = useState("");
  const [firstClass, getfirstClass] = useState("");
  const [dateCreated, setDateCreated] = useState("");
  const [showBooking, setShowBooking] = useState(0);
  const [passengers, setPassengers] = useState([]);

  function ListPassengers({index}) {
    if (index < passengers.length) {
      return (
        <>
        <p>Passenger {index + 1}: {passengers[index].firstName} {passengers[index].lastName}</p>
        <ListPassengers index={index + 1} />
        </>
      );
    }
  }

  function submit() {
    fetch(`http://localhost:8080/bookings/confirmation/${confirmationNumber}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.passengers[0].lastName === lastName) {
          getfirstName(data.passengers[0].firstName);
          getlastName(data.passengers[0].lastName);
          setPassengers(data.passengers);
          gettotalAmount(data.totalAmount);
          geteconomy(data.seatsBooked.economy);
          getpremiumEconomy(data.seatsBooked.premiumEconomy);
          getfirstClass(data.seatsBooked.firstClass);
          setDateCreated(data.createdAt);
          setShowBooking(1);
        } else {
          setShowBooking(0);
        }
      });
  }

  function BookingInfo() {
    return (
      <div className="bg-gray-100 text-black rounded-lg p-4 mb-4 border border-gray-300">
        <h2 className="font-bold mb-4 text-[#0B1F3A]">Booking Information</h2>

        <div className="mb-4">
          <ListPassengers index={0}/>
        </div>
        <div className="mb-4">Total Amount: ${totalAmount}</div>
        <div className="mb-4">Economy Seats: {economy}</div>
        <div className="mb-4">Premium Economy Seats: {premiumEconomy}</div>
        <div className="mb-4">First Class Seats: {firstClass}</div>
        <div className="mb-4">Date Created: {dateCreated}</div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-50 bg-[#0B1F3A] min-h-screen">
      <div className="bg-white w-full max-w-md rounded-2xl p-4 text-center mb-4 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0B1F3A] mb-4">Lookup Page</h1>

        <p className="text-gray-700 mb-4">
          Enter your confirmation number and last name to find your booking.
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={confirmationNumber}
            onChange={(e) => getconfirmationNumber(e.target.value)}
            placeholder="Confirmation Number"
            className="w-full bg-gray-100 text-black py-4 px-4 rounded-lg mb-4 border border-gray-300"
          />

          <input
            type="text"
            value={lastName}
            onChange={(e) => getlastName(e.target.value)}
            placeholder="Last Name"
            className="w-full bg-gray-100 text-black py-4 px-4 rounded-lg mb-4 border border-gray-300"
          />

          <button
            onClick={submit}
            className="w-full bg-[#2EC4B6] text-white py-4 rounded-lg font-bold mb-4 hover:bg-[#28afa3]"
          >
            Submit
          </button>
        </div>
        {showBooking == 1 && <BookingInfo/>}
      </div>
    </div>
  );
}
