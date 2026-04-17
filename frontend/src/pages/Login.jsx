import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await axios.post(
            "http://localhost:5000/api/auth/login",
            data
        );

        localStorage.setItem("token", res.data.token);

        alert("Login Successful");
        navigate("/dashboard");
    };

    return (
        <div className="container">
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Email"
                    onChange={(e) => setData({ ...data, email: e.target.value })} />

                <input type="password" placeholder="Password"
                    onChange={(e) => setData({ ...data, password: e.target.value })} />

                <button>Login</button>
            </form>
        </div>
    );
}