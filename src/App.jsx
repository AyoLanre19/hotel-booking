import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Shared Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HotelReg from './components/HotelReg';
import RoomDetails from './components/RoomDetails';

// Public Pages
import Home from './pages/Home';
import AllRooms from './pages/AllRooms';
import MyBookings from './pages/MyBookings';
import NotFound from './pages/NotFound';

// Owner Pages
import Layout from './pages/hotelOwner/Layout';
import Dashboard from './pages/hotelOwner/Dashboard';  // Updated path
import AddRoom from './pages/hotelOwner/AddRoom';    // Updated path
import ListRoom from './pages/hotelOwner/ListRoom';  // Updated path

const App = () => {
  const location = useLocation();
  const isOwnerPath = location.pathname.includes('/owner');

  return (
    <div className='flex flex-col min-h-screen'>
      {!isOwnerPath && <Navbar />}
      {false && <HotelReg />} {/* You can enable this conditionally later */}

      <main className='flex-1'>
        <Routes>
          {/* Public Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<AllRooms />} />
          <Route path='/rooms/:id' element={<RoomDetails />} />
          <Route path='/my-bookings' element={<MyBookings />} />

          {/* Owner Routes */}
          <Route path='/owner' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='add-room' element={<AddRoom />} />
            <Route path='list-room' element={<ListRoom />} />
          </Route>

          {/* Fallback */}
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>

      {!isOwnerPath && <Footer />}
    </div>
  );
};

export default App;