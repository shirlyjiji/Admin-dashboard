import { useEffect, useState } from "react";
import axios from "axios";

function DashboardMessages() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/messages")
            .then(res => setMessages(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="container mt-4">
            <div className="card shadow-lg border-0 rounded-3 mx-5 mt-5">
                <div
                    className="card-header text-white"
                    style={{ backgroundColor: "#0d6efd" }}
                >
                    <h4 className="mb-0 p-3">
                        📩 Contact Messages
                    </h4>
                </div>
                <div className="card-body p-4" style={{ backgroundColor: "#F5F5F5" }}>
                    <table className="table table-hover align-middle text-center">
                        <thead
                            style={{
                                backgroundColor: "#0d6efd",
                                color: "white",
                            }}
                        >
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Message</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {messages.length > 0 ? (
                                messages.map((msg) => (
                                    <tr
                                        key={msg._id}
                                        style={{
                                            backgroundColor: "#FFDFEF",
                                            borderBottom: "1px solid #0d6efd",
                                            
                                        }}
                                    >
                                        <td className="fw-bold text-dark">{msg.name}</td>
                                        <td>
                                            <a href={`mailto:${msg.email}`} className="text-decoration-none text-primary">
                                                {msg.email}
                                            </a>
                                        </td>
                                        <td className="text-muted">{msg.message}</td>
                                        <td className="small text-secondary">
                                            {new Date(msg.createdAt).toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-4 text-muted">
                                        No messages found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default DashboardMessages;
