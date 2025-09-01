import { Link } from 'react-router-dom';
import { IoIosChatbubbles, IoIosMail, IoIosNotifications } from 'react-icons/io';
import { useEffect, useState } from 'react';
import axios from 'axios';

function Header({ propertyCount }) {
    const [messageCount, setMessageCount] = useState(0);
    const [messages, setMessages] = useState([]);
    const [showSidebar, setShowSidebar] = useState(false);

    // 🔹 Fetch message count
    useEffect(() => {
        const fetchCount = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/messages/count");
                setMessageCount(res.data.count);
            } catch (err) {
                console.error("Error fetching message count", err);
            }
        };
        fetchCount();
        const interval = setInterval(fetchCount, 5000);
        return () => clearInterval(interval);
    }, []);

    // 🔹 Fetch all messages
    const fetchMessages = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/messages");
            setMessages(res.data);
        } catch (err) {
            console.error("Error fetching messages", err);
        }
    };

    const toggleSidebar = () => {
        setShowSidebar(!showSidebar);
        if (!showSidebar) fetchMessages();
    };

    return (
        <div>
            {/* 🔹 Navbar */}
            <nav className="navbar navbar-expand-lg fixed-top" id="admin-menu">
                <div className="container-fluid">
                    <Link to="/">
                        <img src="../images/AURALUXE.png" alt="logo" className="admin-logo" />
                    </Link>

                    <ul className="nav justify-content-center" style={{ gap: "15px" }}>
                        {/* 🔔 Notifications */}
                        <li className="nav-item position-relative">
                            <span className="nav-link" id="Io-icon">
                                <IoIosNotifications size={25} />
                                {propertyCount > 0 && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: "-5px",
                                            right: "-10px",
                                            background: "#28a745", // ✅ green color
                                            color: "white",
                                            borderRadius: "50%",
                                            padding: "2px 7px",
                                            fontSize: "12px",
                                            fontWeight: "bold",
                                            border: "2px solid white" // optional: gives a nice separation
                                        }}
                                    >
                                        {propertyCount}
                                    </span>
                                )}
                            </span>
                        </li>

                        {/* 📧 Mail */}
                        <li className="nav-item">
                            <span className="nav-link" id="Io-icon">
                                <IoIosMail size={25} />
                            </span>
                        </li>

                        {/* 💬 Messages */}
                        <li className="nav-item position-relative">
                            <span
                                onClick={toggleSidebar}
                                className="nav-link"
                                id="Io-icon"
                                style={{ cursor: "pointer" }}
                            >
                                <IoIosChatbubbles size={25} />
                                {messageCount > 0 && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: "-3px",
                                            right: "-10px",
                                            background: "#f70101",
                                            color: "white",
                                            borderRadius: "50%",
                                            padding: "1px 8px",
                                            fontSize: "12px"
                                        }}
                                    >
                                        {messageCount}
                                    </span>
                                )}
                            </span>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* 🔹 Sidebar (Messages Offcanvas) */}
            <div
                className={`offcanvas offcanvas-end ${showSidebar ? "show" : ""}`}
                style={{
                    visibility: showSidebar ? "visible" : "hidden",
                    backgroundColor: "#edf2f6",
                    width: "320px",
                    borderLeft: "1px solid #0d6efd",
                    transition: "all 0.3s ease-in-out"
                }}
            >
                <div className="offcanvas-header" style={{ backgroundColor: "#0d6efd", color: "white" }}>
                    <h5 className="offcanvas-title">Messages</h5>
                    <button type="button" className="btn-close btn-close-white" onClick={toggleSidebar}></button>
                </div>

                <div className="offcanvas-body">
                    {messages.length === 0 ? (
                        <p>No messages yet.</p>
                    ) : (
                        <ul className="list-group">
                            {messages.map((msg, index) => (
                                <li
                                    key={index}
                                    className="list-group-item"
                                    style={{
                                        backgroundColor: "#fff",
                                        border: "1px solid #0d6efd",
                                        borderRadius: "8px",
                                        marginBottom: "8px",
                                        color: "#000"
                                    }}
                                >
                                    <strong style={{ color: "#0d6efd" }}>{msg.name}</strong>
                                    <br />
                                    <span style={{ fontSize: "12px" }}>{msg.message}</span>
                                    <br />
                                    <small style={{ color: "#777" }}>
                                        {new Date(msg.createdAt).toLocaleString()}
                                    </small>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Header;
