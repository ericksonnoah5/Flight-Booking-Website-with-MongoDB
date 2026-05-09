import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ setLoggedIn}) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function submit() {
    const newUser = {
      email: username,
      password: password,
      name: name,
    };

    fetch("http://localhost:8080/auth/signup", {
      method: "POST",
      body: JSON.stringify(newUser),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setLoggedIn(1);
        navigate("/search");
      });
  }

  return (
    <div className="flex items-center justify-center p-50 bg-[#0B1F3A] min-h-screen">
      <div className="bg-white w-full max-w-md rounded-2xl p-4 text-center mb-4 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0B1F3A] mb-4">Signup Page</h1>

        <p className="text-gray-700 mb-4">
          Create an account to search flights and book your trip.
        </p>

        <div className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full bg-gray-100 text-black py-4 px-4 rounded-lg mb-4 border border-gray-300"
          />

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Email"
            className="w-full bg-gray-100 text-black py-4 px-4 rounded-lg mb-4 border border-gray-300"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-gray-100 text-black py-4 px-4 rounded-lg mb-4 border border-gray-300"
          />

          <button
            onClick={submit}
            className="w-full bg-[#2EC4B6] text-white py-4 rounded-lg font-bold mb-4 hover:bg-[#28afa3]"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
