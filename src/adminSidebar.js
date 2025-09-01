import { MdBlock, MdDashboard, MdRateReview } from "react-icons/md";
import { SiHiveBlockchain } from 'react-icons/si';
import { FaUsers, FaUser } from 'react-icons/fa';
import { MdMarkUnreadChatAlt } from "react-icons/md";
import { Link } from "react-router-dom";
function AdminSidebar() {
    return (
        <div>
            <div className="admin-panel ">
                <div>
                    <ul className="nav flex-column" id="sidebarcolumn">
                        <Link to='' className="nav-item"><MdDashboard style={{ fontSize: "25px", marginRight: "10px" }} /> Dashboard</Link>
                        <Link to='Properties' className="nav-item"><SiHiveBlockchain style={{ fontSize: "25px", marginRight: "10px" }} /> Properties</Link>
                        <Link to='Customers' className="nav-item"><FaUsers style={{ fontSize: "25px", marginRight: "10px" }} /> Customers</Link>
                        <Link to='Messages' className="nav-item"><MdMarkUnreadChatAlt  style={{ fontSize: "25px", marginRight: "10px" }} /> Messages</Link>
                        <Link to='ContactRequest' className="nav-item"><FaUser style={{ fontSize: "25px", marginRight: "10px" }} /> Requests</Link>
                        <Link to='Reviews' className="nav-item"><MdRateReview style={{ fontSize: "25px", marginRight: "10px" }} /> Reviews</Link>
                    </ul>
                </div>

            </div>
        </div>
    )
}
export default AdminSidebar;