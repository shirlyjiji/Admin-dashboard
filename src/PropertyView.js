import axios from "axios";
import { useState, useEffect } from "react";
import { FaBath, FaBed, FaCheckCircle, FaFacebook, FaFacebookF, FaInstagram, FaTwitter, FaWifi } from "react-icons/fa";
import { IoBed } from "react-icons/io5";
import { IoMdChatbubbles } from "react-icons/io";
import { useParams, useNavigate } from "react-router-dom";
function PropertyView() {

    const { id } = useParams();
    const [viewproperties, setviewproperties] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/properties/newproperty/${id}`)
            .then((response) => {
                setviewproperties(response.data);
            })
            .catch((error) => {
                console.error("Error fetching property:", error);
            });
    }, [id]);

    return (

        <div >
            <div className="container" id="prop-view" >
                <img src={viewproperties.propertyimage} className="view-img" />
                <div className="row">
                    <div className="col-4">
                        <div >
                            <img src="../images/profile.jpg" id="owner-img" />
                        </div>
                        <h4 className="owner-name">Jiji Shirly</h4>
                        <h6 className="owner-type">Owner</h6>
                        <p className="owner-address">Midnight Corner St. Suite 600 San Francisco, CADGE 94107</p>
                        <div className="d-flex p-3 " id="social-icons">
                            <p className="owner-insta"><FaInstagram /></p>
                            <p className="owner-insta"><FaFacebookF /></p>
                            <p className="owner-insta"><FaTwitter /></p>
                        </div>


                        <div className="badge bg-primary" id="owner-price">
                            Price: ${viewproperties.propertyprice}
                        </div>

                        <div className="badge" id="owner-chat"> <IoMdChatbubbles style={{
                            color: "0d6efd",
                            marginRight: "0.4rem", fontSize: "30px"
                        }} />
                            Get In Touch</div>
                    </div>


                    <div className="col">
                        <div className="h4" id="view-head">{viewproperties.propertyname}</div>
                        <div className="d-flex gap-3 mt-4" id="view-icons">
                            <div ><IoBed style={{ marginRight: "5px", color: "0d6efd" }} />{viewproperties.bedroom} Bedroom</div>
                            <div><FaBath style={{ marginRight: "7px", color: "0d6efd" }} />{viewproperties.bathroom} Bedroom</div>
                            <div><FaWifi style={{ marginRight: "5px", color: "0d6efd" }} />{viewproperties.propertyfacilities} </div>
                        </div>
                        <div className="h3 mt-4">Description</div>
                        <p className="mt-3">{viewproperties.propertydescription}</p>
                        <div className="h3 mt-4">Features</div>
                        <table className="table" id="icon-features">
                            <tbody>
                                <tr>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Swimming Pool</td>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Balcony </td>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Air conditioning</td>

                                </tr>
                                <tr>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Terrace</td>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Roof terrace</td>
                                    <td><FaCheckCircle style={{ color: "green" }} /> Kids Play Area</td>

                                </tr>
                                <tr>
                                    <td><FaCheckCircle style={{ color: "green" }} /> 24/7 Security</td>


                                </tr>

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default PropertyView;





