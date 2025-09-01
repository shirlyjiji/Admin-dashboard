import { Outlet } from "react-router-dom";
import AdminSidebar from "./adminSidebar";
import App from "./App";

function AdminDashboard() {
    return (
        <div className="admin-panel1">
            <AdminSidebar />
            <div className="admin-container">
                <Outlet />
                </div>
            
        </div>
    )
}
export default AdminDashboard;