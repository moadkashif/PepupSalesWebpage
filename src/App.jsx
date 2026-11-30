import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Existing Components
import CVBanner from "./components/CVBanner";
import Footer from "./components/Footer";
import GrowthSection from "./components/GrowthSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PepUpSalesSection from "./components/PepUpSalesSection";
import PlatformSolutions from "./components/PlatformSolutions";
import ReachUsSection from "./components/ReachUsSection";
import ScrollToTopButton from "./components/ScrollToTopButton";
import TestimonialSection from "./components/TestimonialSection";

// New Page Import
import SalesforceAutomation from "./pages/Sales-force-automation";

// Home Page Layout Component
const HomePage = () => (
  <>
    <Navbar />
    <Hero />
    <PlatformSolutions />
    <PepUpSalesSection />
    <GrowthSection />
    <TestimonialSection />
    <CVBanner />
    <ReachUsSection />
    <Footer />
    <ScrollToTopButton />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Route */}
        <Route path="/" element={<HomePage />} />

        {/* Sales Force Automation Page Route */}
        <Route path="/sales-force-automation" element={<SalesforceAutomation />} />
      </Routes>
    </Router>
  );
}

export default App;