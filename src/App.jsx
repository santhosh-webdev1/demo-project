App.js
import './App.css'
import Navbar from '../src/Components/Navbar'
import Home from './Components/Home'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Footer from './Components/Footer'
import EventHome from './Event/EventHome'
import AboutHome from './About/AboutHome'
import ContactHome from './Contact/ContactHome'
import RoomHome from './Rooms/RoomHome'
import LoginPage from './LoginPage/Login'

import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import BookingPage from './Booking/BookingPage'

function AppLayout() {
  const location = useLocation();

  // hide Navbar & Footer on login and booking page
  // const hideLayout = location.pathname === "/" || location.pathname === "/booking";
  const hideLayout =  location.pathname === "/booking";

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* First page = Login */}
        {/* <Route path="/" element={<LoginPage />} /> */}

        {/* After login go here */}
        <Route path="/" element={<Home />} />
        <Route path="/room" element={<RoomHome />} />
        <Route path="/event" element={<EventHome />} />
        <Route path="/about" element={<AboutHome />} />
        <Route path="/contact" element={<ContactHome />} />
        <Route path="/booking" element={<BookingPage />} /> 
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
