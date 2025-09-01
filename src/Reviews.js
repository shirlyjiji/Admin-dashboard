import { useEffect, useState } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";

function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/comments");
            setReviews(res.data);
        } catch (err) {
            console.error("Error fetching reviews", err);
            toast.error("Failed to fetch reviews");
        } finally {
            setLoading(false);
        }
    };

    const openDeleteModal = (id) => {
        setSelectedId(id);
        setShowModal(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/comments/${selectedId}`);
            setReviews(reviews.filter((review) => review._id !== selectedId));
            toast.success("Review deleted successfully");
        } catch (err) {
            console.error("Error deleting review", err);
            toast.error("Failed to delete review");
        } finally {
            setShowModal(false);
            setSelectedId(null);
        }
    };

    if (loading) return <p>Loading reviews...</p>;

    return (
        <>
         <Toaster position="top-right" richColors />
        <div className="container mt-4 m-4">
           

            <h3 className="mb-3">All Reviews</h3>
            {reviews.length === 0 ? (
                <p>No reviews yet.</p>
            ) : (
                <table className="table table-striped shadow">
                    <thead>
                        <tr>
                            <th>Property</th>
                            <th>Name</th>
                            <th>Comment</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reviews.map((review) => (
                            <tr key={review._id}>
                                <td>{review.propertyId?.propertyname || "N/A"}</td>
                                <td>{review.name}</td>
                                <td>{review.comment}</td>
                                <td>{new Date(review.createdAt).toLocaleString()}</td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => openDeleteModal(review._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* ✅ Delete Confirmation Modal */}
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this review?</p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={confirmDelete}
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
        </>
    );
}

export default Reviews;
