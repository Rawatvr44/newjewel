// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import HeroSection from './components/HeroSection';
import About from './components/about/about';
import Contact from './components/contact/contact';
import Collections from './components/Collections';
import CustomDesign from './components/CustomDesign';
import Services from './components/Services';
import Admin from './components/Admin';
import AdminLogin from './components/AdminLogin';

const HomePage = () => (
  <main style={{ width: "100%", overflow: "hidden" }}>
    <HeroSection />
    <Collections/>
    <About id="about" />
    <Contact id="contact" />
  </main>
);

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/custom" element={<CustomDesign />} />
        <Route path="/services" element={<Services />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="*" element={<div style={{ padding: '100px', textAlign: 'center' }}><h1>404 Not Found</h1></div>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
