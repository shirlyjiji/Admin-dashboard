import { useState, useEffect } from "react";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { useParams, useNavigate } from "react-router-dom";

function Editproperty() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [previewImages, setPreviewImages] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [images, setImages] = useState([]);

    const [formData, setFormData] = useState({
        propertyname: '',
        location: '',
        state: '',
        propertytype: '',
        propertyprice: '',
        youhereto: '',
        propertyfacilities: '',
        furnishingstatus: '',
        bhktype: '',
        bedroom: '',
        floors: '',
        bathroom: '',
        ceiling: '',
        propertystatus: '',
        contactno: '',
        propertydescription: '',
    });

    const toBase64 = (file) =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });

    // Fetch property data
    useEffect(() => {
        axios.get(`http://localhost:5000/api/properties/newproperty`)
            .then((res) => {
                const found = res.data.find(item => item._id === id);
                if (found) {
                    setFormData(found);
                    setExistingImages(found.propertyimage || []);
                    setPreviewImages(found.propertyimage || []);
                }
            })
            .catch(err => console.error(err));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files).slice(0, 6);
        const previews = files.map(file => URL.createObjectURL(file));
        setPreviewImages([...existingImages, ...previews]);

        const promises = files.map(file => toBase64(file));
        Promise.all(promises).then(base64Images => setImages(base64Images));
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        try {
            const updatedImages = images.length > 0 ? [...existingImages, ...images] : existingImages;

            const updatedData = {
                ...formData,
                propertyimage: updatedImages
            };

            await axios.put(`http://localhost:5000/api/properties/${id}`, updatedData, {
                withCredentials: true
            });

            toast.success("Property updated successfully!");
            navigate("/Properties");
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to update property");
        }
    };
    return (
        <>
            <Toaster position="Top-center" richColors />
            <div className='container' >
                <div id="editproperty-cont">
                    <h2 className='editproperty-head'>Edit Property</h2>
                    <form onSubmit={onSubmit}>
                        <div className='row'>
                            <div className='col'>
                                <label className="form-label">Property Name</label>
                                <input type='text' className='form-control' name="propertyname" value={formData.propertyname} onChange={handleChange} />
                            </div>
                            <div className='col'>
                                <label className="form-label">Location</label>
                                <select class="form-select" name="location" value={formData.location} onChange={handleChange}>
                                    <option >--select--</option>
                                    <option>Banglore</option>
                                    <option>Chennai</option>
                                    <option>Coimbatore</option>
                                    <option>Trivandrum</option>
                                    <option>Kanniyakumari</option>

                                </select>

                            </div>
                        </div>

                        <label className="form-label">State</label>
                        <input type='text' className='form-control' name="state" value={formData.state} onChange={handleChange} />

                        <label className="form-label">Property Type</label>
                        <select class="form-select" name="propertytype" value={formData.propertytype} onChange={handleChange}>
                            <option value="">--select--</option>
                            <option value="Residential">Residential</option>
                            <option value="Commercial">Commercial</option>
                            <option value="Apartment">Apartment</option>
                        </select>


                        <label className="form-label">Price</label>
                        <input type='text' className='form-control' name="propertyprice" value={formData.propertyprice} onChange={handleChange} />

                        <label className="form-label">You are here to:</label>
                        <select class="form-select" name="youhereto" value={formData.youhereto} onChange={handleChange}>
                            <option value="">--select--</option>
                            <option value="Banglore">Sell</option>
                            <option value="Chennai">Rent/Lease</option>
                        </select>


                        <div className='row'>
                            <div className='col'>
                                <label className="form-label">Facilities</label>
                                <select class="form-select" name="propertyfacilities" value={formData.propertyfacilities} onChange={handleChange}>
                                    <option value="">--select--</option>
                                    <option value="Banglore">CCtv</option>
                                    <option value="Chennai">Air conditioning</option>
                                    <option value="Coimbatore">Swimming pool</option>
                                    <option value="Trivandrum">Hot water</option>
                                    <option value="Kanniyakumari">Kids Play Area</option>
                                </select>
                            </div>
                            <div className='col'>
                                <label className="form-label">Furnishing Status</label>
                                <select class="form-select" name="furnishingstatus" value={formData.furnishingstatus} onChange={handleChange}>
                                    <option >--select--</option>
                                    <option>Furnished</option>
                                    <option>Semi-Furnished</option>
                                    <option>Unfurnished</option>
                                </select>
                            </div>
                            <div className='col'>
                                <label className="form-label">BHK Type</label>
                                <select class="form-select" name="bhktype" value={formData.bhktype} onChange={handleChange}>
                                    <option>--select--</option>
                                    <option>1+</option>
                                    <option>2+</option>
                                    <option>3+</option>
                                    <option>4+</option>
                                    <option>5+</option>
                                </select>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col">
                                <label className="form-label">Bedroom</label>
                                <input type='number' className='form-control' name="bedroom" value={formData.bedroom} onChange={handleChange} />
                            </div>
                            <div className="col">
                                <label className="form-label">Floors</label>
                                <input type='number' className='form-control' name="floors" value={formData.floors} onChange={handleChange} />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <label className="form-label">Bathroom</label>
                                <input type='number' className='form-control' name="bathroom" value={formData.bathroom} onChange={handleChange} />

                                <label className="form-label">Ceiling</label>
                                <input type='number' className='form-control' name="ceiling" value={formData.ceiling} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col">
                                <label className="form-label">Property Status</label>
                                <select class="form-select" name="propertystatus" value={formData.propertystatus} onChange={handleChange}>
                                    <option value="">--select--</option>
                                    <option value="Residential">Ready To Move</option>
                                    <option value="Commercial">Under Construction</option>
                                </select>


                                <label className="form-label">Contact Number</label>
                                <input type='tel' className='form-control' name="contactno" value={formData.contactno} onChange={handleChange} />
                            </div>
                        </div>
                        {/* Property Image */}
                        <label className="pt-2 pb-2">Property Image</label>
                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={handleImageChange}

                        />
                        <div className="d-flex flex-wrap mt-2">
                            {previewImages.map((img, i) => (
                                <img key={i} src={img} alt="preview" width="100" height="100" className="m-1 rounded" />
                            ))}
                        </div>

                        <label className="form-label">Description</label>
                        <input type='text' className='form-control' name="propertydescription" style={{ height: "100px" }}
                            value={formData.propertydescription} onChange={handleChange} />

                        <button type="button" className='btn btn-outline-dark' id="cancel-propbtn" onClick={() => navigate('/property-list')}>Cancel</button>
                        <button type="submit" className='btn' id="save-propbtn">Save</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Editproperty;
