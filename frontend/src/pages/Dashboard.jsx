import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
    const [expenses, setExpenses] = useState([]);
    const [form, setForm] = useState({
        title: "",
        amount: "",
        category: ""
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get("http://localhost:5000/api/expense", {
            headers: { Authorization: token }
        })
            .then(res => setExpenses(res.data));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post(
            "http://localhost:5000/api/expense",
            form,
            {
                headers: { Authorization: token }
            }
        );

        alert("Expense Added");
        window.location.reload();
    };

    return (
        <div className="container">
            <h2>Dashboard</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Title"
                    onChange={(e) => setForm({ ...form, title: e.target.value })} />

                <input placeholder="Amount"
                    onChange={(e) => setForm({ ...form, amount: e.target.value })} />

                <input placeholder="Category"
                    onChange={(e) => setForm({ ...form, category: e.target.value })} />

                <button>Add Expense</button>
            </form>

            <h3>Your Expenses</h3>

            {expenses.map((exp) => (
                <div className="expense" key={exp._id}>
                    {exp.title} - ₹{exp.amount} - {exp.category}
                </div>
            ))}
        </div>
    );
}