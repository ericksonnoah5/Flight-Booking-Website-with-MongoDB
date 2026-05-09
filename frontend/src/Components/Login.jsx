import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setLoggedIn }) {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function submit() {
        const credentials = {
            email: username,
            password: password,
        };

        fetch("http://localhost:8080/auth/login", {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then((res) => {
                if(res.status == 200) {
                    setLoggedIn(1);
                    navigate("/search");
                }
            })
    }

    return (
        <div className="flex items-center justify-center p-50 bg-[#0B1F3A] min-h-screen">
            <div className="bg-gray-100 w-full max-w-md rounded-2xl p-4 text-center mb-4">
                <h1 className="text-3xl font-bold text-black mb-4">Login Page</h1>

                <p className="text-black mb-4">
                    Log in to your account to search flights and book your trip.
                </p>

                <div className="space-y-3">
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Email"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full bg-gray-200 text-black py-4 rounded-lg mb-4"
                    />

                    <button
                        onClick={submit}
                        className="w-full bg-[#2EC4B6] text-white py-4 rounded-lg font-bold mb-4 hover:p-5"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
}