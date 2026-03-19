import { useState } from 'react'
import './App.css'
import AddRoom from './components/room/AddRomm'
import ExistingRooms from './components/room/ExistingRooms'
import Home from './components/home/Home'
import EditRoom from './components/room/EditRoom'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layouts/Navbar'
import Footer from './components/layouts/Footer'
import RoomListing from './components/room/RoomListing'
import Admin from './components/admin/Admin'
import MainHeader from './components/layouts/MainHeader'
import Checkout from './components/bookings/Checkout'
import BookingSucces from './components/bookings/BookingSucces'
import ShowAllBokings from './components/bookings/ShowAllBokings'
import FindMyBooking from './components/bookings/FindMyBooking'

function App() {
  return (
    <BrowserRouter>
      <main>
        <Navbar />
        <Routes>
          
          <Route path="/" element={<Home/>} />
          <Route path="/edit-room/:roomId" element={<EditRoom />} />
          <Route path="/existing-rooms" element={<ExistingRooms />} />
          <Route path="/add-room" element={<AddRoom />} />
          <Route path="/book-room/:roomId" element={<Checkout />} />
          <Route path="/browse-all-rooms" element={<RoomListing />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/booking-succes" element={<BookingSucces />} />
          <Route path="/bookings/all-bookings" element={<ShowAllBokings />} />
          <Route path="/find-booking" element={<FindMyBooking />} />
          
          
        </Routes>
        <Footer />
        
      </main>
    </BrowserRouter>
  );
}

export default App;
