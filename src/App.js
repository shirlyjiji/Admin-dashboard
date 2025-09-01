
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'

import AdminSidebar from './adminSidebar';
import { MdDoorbell, MdNotifications } from 'react-icons/md';
import { IoIosChatbubbles, IoIosMail, IoIosNotifications } from 'react-icons/io';
import AdminDashboard from './AdminDashboard';
import Dashboard from './Dashboard';
import Property from './property';
import Customers from './Customers';
import Editproperty from './editproperty';
import EditUser from './EditUser';
import Agents from './Agents';
import Reviews from './Reviews';
import PropertyView from './PropertyView';
import DashboardMessages from './Messages';
import contactRequest from './ContactRequest';
import Header from './Header';
import ContactRequest from './ContactRequest';


function App() {
  return (
    <Router>
      <Appcontent />
    </Router>
  );
}


function Appcontent() {
  return (
    <div>
      <Header />


      <Routes>
        <Route path="/" element={<AdminDashboard />}>
          <Route index element={<Dashboard />} />
          <Route path="properties" element={<Property />} />
          <Route path="Customers" element={<Customers />} />
          <Route path="Messages" element={<DashboardMessages />} />
          <Route path='ContactRequest' element={<ContactRequest />} />
          <Route path='Reviews' element={<Reviews />} />
          <Route path="/edit/:id" element={<Editproperty />} />
          <Route path="/user/:id" element={<EditUser />} />
          <Route path='/view/:id' element={<PropertyView />} />
        </Route>
      </Routes>



    </div >
  );
}

export default App;
