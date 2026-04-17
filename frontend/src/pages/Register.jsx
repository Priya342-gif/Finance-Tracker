import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post("http://localhost:5000/api/auth/register", data);

        alert("Registered Successfully");
        navigate("/login");
    };

    return (
        <div className="container">
            <h2>Register</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Name"
                    onChange={(e) => setData({ ...data, name: e.target.value })} />

                <input placeholder="Email"
                    onChange={(e) => setData({ ...data, email: e.target.value })} />

                <input type="password" placeholder="Password"
                    onChange={(e) => setData({ ...data, password: e.target.value })} />

                <button>Register</button>
            </form>
        </div>
    );
}