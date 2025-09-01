import { useEffect, useState } from "react";
import axios from "axios";

function ContactRequest() {
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/contactrequest/all-requests")
            .then((res) => setRequests(res.data))
            .catch((err) => console.error(err));
    }, []);

    const markViewed = (id) => {
        axios
            .put(`http://localhost:5000/api/contactrequest/mark-viewed/${id}`)
            .then((res) => {
                setRequests((prev) =>
                    prev.map((r) => (r._id === id ? res.data : r))
                );
            })
            .catch((err) => console.error(err));
    };

    return (
        <div className="container mt-5 m-4">
            <h4>All Contact Requests</h4>

            <table className="table table-bordered table-hover mt-3">
                <thead className="table-light">
                    <tr>
                        <th>Property</th>
                        <th>Sender</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {requests.length > 0 ? (
                        requests.map((r) => (
                            <tr key={r._id}>
                                <td>{r.propertyName}</td>
                                <td>{r.senderName}</td>
                                <td>{r.senderEmail}</td>
                                <td>{r.senderPhone}</td>
                                <td
                                    style={{
                                        color: r.status === "Pending" ? "orange" : "green",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {r.status}
                                </td>
                                <td>
                                    {r.status === "Pending" && (
                                        <button
                                            className="btn btn-sm btn-success"
                                            onClick={() => markViewed(r._id)}
                                        >
                                            Mark as Viewed
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center">
                                No requests found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ContactRequest;
