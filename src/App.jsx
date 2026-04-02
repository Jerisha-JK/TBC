import './App.css'
import Footer from './Components/Footer/Footer';
import Navbar from './Components/Navbar/Navbar'
import About from './Pages/About';
import FAQs from './Pages/FAQs';
import Franchise from './Pages/Franchise';
import Franchise_reg from './Pages/Franchise_reg';
import Home from './Pages/Home'

// ❌ Remove Router import
import { Routes, Route } from "react-router-dom";
import Contact from './Section/Contact/Contact';
import Region from './Pages/Region';
import ScrollToTopButton from './Components/Scroll Up/Scroll';
import Terms from './Section/Terms/Terms';
import Privacy from './Section/Privacy/Privacy';
import IndiaMap from './Components/Mapp/Mapp';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/franchise" element={<Franchise />} />
        <Route path="/franchise_form" element={<Franchise_reg />} />
        <Route path="/regions" element={<Region />} />
        <Route path="/fAQ" element={<FAQs/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/terms" element={<Terms/>} />
        <Route path="/privacy" element={<Privacy/>} />
        <Route path="/map" element={<IndiaMap/>} />

      </Routes>
        <ScrollToTopButton/>

      <Footer/>
    </>
  )
}

export default App