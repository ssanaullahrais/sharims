import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayouts";
import 'leaflet/dist/leaflet.css';
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SocialMedia from "./pages/SocialMediaManagment";
import WebDev from "./pages/Services/WebDevelopment";
import DigitalMarketing from "./pages/Services/DigitalMarketing";
import CyberSecurity from "./pages/Services/Cybersecurity";
import Sale from "./pages/Services/SaleSolutions";
import Monitoring from "./pages/Services/MonitoringServices";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/social" element={<MainLayout><SocialMedia /></MainLayout>} />
        <Route path="/services/webdevelopment" element={<MainLayout><WebDev /></MainLayout>} />
        <Route path="/services/digitalmarketing" element={<MainLayout><DigitalMarketing /></MainLayout>} />
        <Route path="/services/cybersecurity" element={<MainLayout><CyberSecurity /></MainLayout>} />
        <Route path="/services/salesolution" element={<MainLayout><Sale /></MainLayout>} />
        <Route path="/services/monitoringservices" element={<MainLayout><Monitoring /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
