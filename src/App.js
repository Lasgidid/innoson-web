import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Caris from './pages/Cars/Caris';
import Connect from './pages/Cars/Connect';
import G20Smart from './pages/MPV/G20Smart';
import Ikenga from './pages/MPV/Ikenga';
import Capa from './pages/MPV/Capa';
import Granite from './pages/PickUp/Granite';
import Carrier4WD from './pages/PickUp/Carrier4WD';
import G80 from './pages/SUVs/G80';
import G40 from './pages/SUVs/G40';
import G5T from './pages/SUVs/G5T';
import G6T from './pages/SUVs/G6T';
import MiniBus from './pages/Buses/MiniBus';
import Seriki from './pages/Buses/Seriki';
import Bus6540 from './pages/Buses/Bus6540';
import Bus6601 from './pages/Buses/Bus6601';
import Bus6800 from './pages/Buses/Bus6800';
import Bus6857 from './pages/Buses/Bus6857';
import CNGBus from './pages/Buses/CNGBus';
import Blog from './pages/Blog';
import About from './pages/About';
import Contact from './pages/Contact';
import './styles/App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/caris' element={<Caris />} />
        <Route path='/connect' element={<Connect />} />
        <Route path='/g20smart' element={<G20Smart />} />
        <Route path='/ikenga' element={<Ikenga />} />
        <Route path='/capa' element={<Capa />} />
        <Route path='/granite' element={<Granite />} />
        <Route path='/carrier4wd' element={<Carrier4WD />} />
        <Route path='/g80' element={<G80 />} />
        <Route path='/g40' element={<G40 />} />
        <Route path='/g5t' element={<G5T />} />
        <Route path='/g6t' element={<G6T />} />
        <Route path='/minibus' element={<MiniBus />} />
        <Route path='/seriki' element={<Seriki />} />
        <Route path='/6540' element={<Bus6540 />} />
        <Route path='/6601' element={<Bus6601 />} />
        <Route path='/6800' element={<Bus6800 />} />
        <Route path='/6857' element={<Bus6857 />} />
        <Route path='/cngbus' element={<CNGBus />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
