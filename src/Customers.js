import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner"; // import Sonner toast
import Modal from "./Modal"; // We'll create a simple Modal component

function Customers() {
    const navigate = useNavigate();
    const [userdata, setuserdata] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    useEffect(() => {
        if (searchTerm.trim() === "") {
            axios
                .get("http://localhost:5000/api/user")
                .then((response) => setuserdata(response.data))
                .catch((error) => console.error(error));
            return;
        }

        const fetchUsers = setTimeout(() => {
            axios
                .get(`http://localhost:5000/api/user/search?keyword=${searchTerm}`)
                .then((response) => setuserdata(response.data))
                .catch((error) => console.error(error));
        }, 300);

        return () => clearTimeout(fetchUsers);
    }, [searchTerm]);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/user")
            .then((response) => setuserdata(response.data))
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    const confirmDelete = (id) => {
        setSelectedUserId(id);
        setIsModalOpen(true); // Open modal instead of window.confirm
    };

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/user/${selectedUserId}`);
            setuserdata(userdata.filter((user) => user._id !== selectedUserId));
            toast.success("User deleted successfully!");
        } catch (error) {
            console.error("Error deleting user:", error);
            toast.error("Failed to delete user");
        } finally {
            setIsModalOpen(false);
            setSelectedUserId(null);
        }
    };

    return (
        <>
            <Toaster position="Top-center" richColors />
        <div>
            <div className="container">
                <input
                    type="text"
                    placeholder="Search Customer here.."
                    className="customer-search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="container">
                <table id="propertytable">
                    <tbody>
                        {userdata.map((userdetails, index) => (
                            <tr key={index}>
                                <td>
                                    <img
                                        src={userdetails.profilePic}
                                        alt="Profile"
                                        width="60"
                                        height="60"
                                        style={{
                                            objectFit: "cover",
                                            borderRadius: "50%",
                                            marginLeft: "2rem",
                                            marginTop: "1rem",
                                            marginBottom: "1rem",
                                        }}
                                    />
                                </td>
                                <td style={{ padding: "10px" }}>{userdetails.username}</td>
                                <td>{userdetails.email}</td>
                                <td>{userdetails.city}</td>
                                <td>{userdetails.contact}</td>
                                <td>
                                    <div
                                        className="btn btn-success"
                                        onClick={() => navigate(`/user/${userdetails._id}`)}
                                    >
                                        Edit
                                    </div>
                                </td>
                                <td>
                                    <div
                                        className="btn btn-danger"
                                        onClick={() => confirmDelete(userdetails._id)}
                                    >
                                        Delete
                                    </div>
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
                    message="Are you sure you want to delete this user?"
                    onConfirm={handleDelete}
                    onCancel={() => setIsModalOpen(false)}
                />
            )}
        </div>
         </>
    );
}

export default Customers;
