import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Toaster,toast } from "sonner";



function EditUser() {
    const { id } = useParams(); // from route /edit-user/:id
    const navigate = useNavigate();

    const reader = new FileReader();
    reader.onloadend = () => setPreviewImage(reader.result);

    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        contact: "",
        address: "",
        city: "",
        state: "",
        profilePic: "",
    });

    const [previewImage, setPreviewImage] = useState(null);
    const [file, setFile] = useState(null);

    const getUserFromToken = () => {
        const token = document.cookie
            .split("; ")
            .find(row => row.startsWith("token="))
            ?.split("=")[1];
        if (token) {
            try {
                const userInfo = JSON.parse(atob(token));
                return userInfo;
            } catch (err) {
                console.error("Invalid token", err);
                return null;
            }
        }
        return null;
    };

    useEffect(() => {
        const user = getUserFromToken();
        if (!user) {
            alert("Not logged in!");
            navigate("/login");
            return;
        }

        axios.get(`http://localhost:5000/api/user/${user._id}`)
            .then((res) => {
                const data = res.data;
                setFormData({
                    firstname: data.firstname || "",
                    lastname: data.lastname || "",
                    email: data.email || "",
                    password: data.password || "",
                    contact: data.contact || "",
                    address: data.address || "",
                    city: data.city || "",
                    state: data.state || "",
                    profilePic: data.profilePic || "",
                });
                if (data.profilePic) setPreviewImage(data.profilePic);
            })
            .catch((err) => console.error("Error fetching user:", err));
    }, [navigate]);




    useEffect(() => {
        axios.get(`http://localhost:5000/api/user/${id}`)
            .then((res) => {
                const userData = res.data;
                setFormData(prev => ({
                    ...prev,
                    email: userData.email,
                    username: userData.username, // adjust based on your model
                }));
            })
            .catch((err) => console.error("Error fetching user:", err));
    }, [id]);


    useEffect(() => {
        axios.get(`http://localhost:5000/api/user/`)
            .then((res) => {
                const found = res.data.find(item => item._id === id);
                if (found) setFormData(found);
            })
            .catch((err) => console.error(err));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e) => {
        const files = e.target.files[0];
        setFile(files);
        if (files) {
            const reader = new FileReader();
            reader.onloadend = () => setPreviewImage(reader.result);
            reader.readAsDataURL(files);
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const updatedData = {
                ...formData,
                profilePic: previewImage // attach base64 string
            };

            await axios.put(`http://localhost:5000/api/user/${id}`, updatedData);
            toast.success("User updated successfully");
            navigate("/Customers");
        } catch (err) {
            console.error("Error updating user:", err);
            toast.error("Error updating user");
        }
    };
    return (
        <>
            <Toaster position="Top-center" richColors />
        <div className="container">
            <div className='container' id="edituser-cont">
                <h2 className='edituser-head'>Edit Profile</h2>

                <form onSubmit={handleSubmit} >

                    <label className="form-label">Upload Profile Pic</label>
                    <div>
                        <input type="file" className="form-input" onChange={handleImageChange}
                            accept="image/*"></input>
                    </div>
                    <div>  {previewImage && <img src={previewImage} alt="Preview" width="150" className="my-2" />}

                    </div>
                    <div className='row'>
                        <div className='col'>
                            <label class="form-label">First Name</label>
                            <input type='text' className='form-control' placeholder='FirstName'
                                name="firstname" value={formData.firstname} onChange={handleChange} ></input>
                        </div>

                        <div className='col'>
                            <label class="form-label">Last Name</label>
                            <input type='text' className='form-control' placeholder='LastName'
                                name="lastname" value={formData.lastname} onChange={handleChange}></input>
                        </div>
                    </div>

                    <label class="form-label">Email</label>
                    <input type='email' className='form-control' placeholder=''
                        name="email" value={formData.email} onChange={handleChange} readOnly ></input>


                    <label class="form-label">Password</label>
                    <input type='password' className='form-control' placeholder=''
                        name="password" value={formData.password} onChange={handleChange} readOnly></input>


                    <label class="form-label">Contact No</label>
                    <input type='text' className='form-control' placeholder='Enter your Phone No'
                        name="contact" value={formData.contact} onChange={handleChange}></input>


                    <label class="form-label">Address</label>
                    <input type='textarea' className='form-control' placeholder='Enter your  Address'
                        name="address" value={formData.address} onChange={handleChange} ></input>


                    <div className='row'>
                        <div className='col'>
                            <label class="form-label">City</label>
                            <select class="form-select" name="city" value={formData.city} onChange={handleChange} >
                                <option>Chennai</option>
                                <option>Coimbatore</option>
                                <option>Mumbai</option>
                                <option>Delhi</option>
                                <option>Kanyakumari</option>
                            </select>
                        </div>


                        <div className='col'>
                            <label class="form-label">State</label>
                            <select class="form-select" name="state" value={formData.state} onChange={handleChange}>
                                <option>TamilNadu</option>
                                <option>Coimbatore</option>
                                <option>Mumbai</option>
                                <option>Delhi</option>
                                <option>Kanyakumari</option>
                            </select>
                        </div>
                    </div>


                    <button className='btn btn-light' id="canceluser-btn" onClick={() => navigate("/Customers")}>Cancel</button>
                    <button className='btn btn-primary' id="saveuser-btn">Save</button>


                </form>
            </div>

        </div>
        </>
    )
}
export default EditUser;