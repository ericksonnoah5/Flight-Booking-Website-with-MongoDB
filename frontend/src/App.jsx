import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./Components/Signup";
import Lookup from "./Components/Lookup";
import Details from "./Components/Details";
import LandingPage from "./Components/LandingPage";
import Login from "./Components/Login";
import Payment from "./Components/Payment";
import Search from "./Components/Search";

function App() {
  const [loggedIn, setLoggedIn] = useState(0);
  const [economy, setEconomy] = useState("");
  const [premium, setPremium] = useState("");
  const [firstclass, setFirstclass] = useState("");
  const [finaltotal, settotal] = useState("");
  const [flightId, setFlightId] = useState("");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/signup" element={<Signup setLoggedIn={setLoggedIn} />} />

        <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />

        <Route path="/search" element={<Search setFlightId={setFlightId} loggedIn={loggedIn}/>} />

        <Route
          path="/details"
          element={
            <Details
              flightId={flightId}
              economy={economy}
              setEconomy={setEconomy}
              premium={premium}
              setPremium={setPremium}
              firstclass={firstclass}
              setFirstclass={setFirstclass}
              settotal={settotal}
            />
          }
        />

        <Route
          path="/payment"
          element={
            <Payment
              flightId={flightId}
              finalTotal={finaltotal}
              premium={premium}
              economy={economy}
              firstClass={firstclass}
            />
          }
        />

        <Route path="/lookup" element={<Lookup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
