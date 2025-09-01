import { FaEdit, FaTrash } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner"; // Sonner toast
import Header from "./Header"; // import header
import Modal from "./Modal";   // Reusable modal

function Property() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [properties, setProperties] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPropertyId, setSelectedPropertyId] = useState(null);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/properties/newproperty")
            .then((response) => {
                setProperties(response.data);
            })
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    useEffect(() => {
        if (searchTerm.trim() === "") {
            axios
                .get("http://localhost:5000/api/properties/newproperty")
                .then((response) => setProperties(response.data))
                .catch((error) => console.error(error));
            return;
        }

        const fetchProperties = setTimeout(() => {
            axios
                .get(`http://localhost:5000/api/properties/search?keyword=${searchTerm}`)
                .then((response) => setProperties(response.data))
                .catch((error) => console.error(error));
        }, 300);

        return () => clearTimeout(fetchProperties);
    }, [searchTerm]);

    const confirmDelete = (id) => {
        setSelectedPropertyId(id);
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/properties/${selectedPropertyId}`);
            setProperties(properties.filter((property) => property._id !== selectedPropertyId));
            toast.success("Property deleted successfully!");
        } catch (error) {
            console.error("Error deleting property:", error);
            toast.error("Failed to delete property");
        } finally {
            setIsModalOpen(false);
            setSelectedPropertyId(null);
        }
    };

    const renderStatusBadge = (status) => {
        switch (status?.toLowerCase()) {
            case "sold":
                return <span className="badge bg-danger">Sold</span>;
            case "negotiation":
                return <span className="badge bg-warning text-dark">Negotiation</span>;
            case "available":
                return <span className="badge bg-success">Available</span>;
            default:
                return <span className="badge bg-primary">Sale</span>;
        }
    };

    return (
        <>
            <Toaster position="top-right" richColors />
            <div>
                <Header propertyCount={properties.length} />

                <div className="container">
                    <input
                        type="text"
                        placeholder="Search here.."
                        className="admin-search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="container">
                    <table id="propertytable">
                        <thead>
                            <tr>
                                <th style={{ padding: "20px" }}>Property Name</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th colSpan="3" style={{ textAlign: "center" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {properties.map((listing, index) => (
                                <tr key={index}>
                                    <td style={{ padding: "20px" }}>{listing.propertyname}</td>
                                    <td>{listing.location}</td>
                                    <td>{listing.propertyprice}</td>
                                    <td>{listing.propertytype}</td>
                                    <td>{renderStatusBadge(listing.propertystatus)}</td>
                                    <td>
                                        <div className="btn btn-outline-primary" onClick={() => navigate(`/view/${listing._id}`)}>View</div>
                                    </td>
                                    <td>
                                        <div className="btn btn-primary" onClick={() => navigate(`/edit/${listing._id}`)}>Edit</div>
                                    </td>
                                    <td>
                                        <div className="btn btn-danger" onClick={() => confirmDelete(listing._id)}>Delete</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal component */}
                {isModalOpen && (
                    <Modal
                        title="Confirm Delete"
                        message="Are you sure you want to delete this property?"
                        onConfirm={handleDelete}
                        onCancel={() => setIsModalOpen(false)}
                    />
                )}
            </div>
        </>
    );
}

export default Property;
