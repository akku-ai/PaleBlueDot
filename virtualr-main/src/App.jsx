import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"; // Import useLocation
import About from "./components/About";
import Auto from "./components/Auto";
import Billing from "./components/Billing";
import Cancel from "./components/Cancel";
import Contact from "./components/Contact";
import Design from "./components/Design";
import Events from "./components/Events";
import DisclaimerRender from "./components/DisclaimerRender";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";
import Growth from "./components/Growth";
import GrowthPack from "./components/GrowthPack";
import HeroSection from "./components/HeroSection";
import Lite from "./components/Lite";
import LitePack from "./components/LitePack";
import Login from "./components/Login";
import Master from "./components/Master";
import MasterPack from "./components/MasterPack";
import Navbar from "./components/Navbar";
import PrivacyRender from "./components/PrivacyRender";
import Profile from "./components/Profile";
import Reports from "./components/Reports";
import Results from "./components/Results";
import Services from "./components/Services";
import Signup from "./components/Signup";
import Success from "./components/Success";
import Steps from "./components/Steps";
import Docs from "./components/Docs";
import Workflow from "./components/Workflow";
import TermsRender from "./components/TermsRender";



// ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force full reset on navigation
    setTimeout(() => {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    }, 0);
  }, [pathname]);


  return null;
} 

// Footer rendering logic extracted to a separate component
const ConditionalFooter = () => {
  const location = useLocation(); // Get the current path
  return (
    <>
        {location.pathname !== "/master" && location.pathname !== "/lite" &&location.pathname !== "/growth" && <Footer />}

     
    </>
  );
};

const App = () => {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  return (
    <BrowserRouter>
    <div className="flex justify-center min-h-screen scroll-smooth">
    <div className="max-w-[1680px] w-full">
    <ScrollToTop />
      <Navbar userName={userName} setUserName={setUserName} userEmail={userEmail} setUserEmail={setUserEmail}/>

      <div>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection userName={userName} />
                <Workflow />
                <Auto />
                <Design />              
                <FeatureSection userName={userName} />
              </>
            }
          />
           <Route path="/litepack" element={<LitePack userName={userName} setUserName={setUserName} />} />
           <Route path="/steps" element={<Steps  userName={userName}/>} />
           <Route path="/growthpack" element={<GrowthPack   userName={userName} setUserName={setUserName}/>} />
           <Route path="/masterpack" element={<MasterPack  userName={userName} setUserName={setUserName} />} />
            <Route path="/success" element={<Success />} />
            <Route path="/cancel" element={<Cancel />} />
            <Route path="/terms" element={<TermsRender />} />
            <Route path="/privacy" element={<PrivacyRender />} />
            <Route path="/disclaimer" element={<DisclaimerRender />} />
            <Route path="/profile" element={<Profile  userName={userName} userEmail={userEmail} />}/>
            <Route path="/billing" element={<Billing  setUserName={setUserName} userEmail={userEmail} />}/>
            <Route path="/results" element={<Results  setUserName={setUserName} userEmail={userEmail} />}/>
            <Route path="/reports" element={<Reports  userName={userName} userEmail={userEmail} />}/>
          <Route path="/master" element={<Master userEmail={userEmail} userName={userName} setUserName={setUserName} />}/>
          <Route path="/lite" element={<Lite userEmail={userEmail}  userName={userName}  setUserName={setUserName} />}/>
          <Route path="/growth" element={<Growth userEmail={userEmail} userName={userName} setUserName={setUserName}/>}/>
          <Route
  path="/login"
  element={<Login key="login" setUserName={setUserName} setUserEmail={setUserEmail} />}
/>
<Route
  path="/signup"
  element={<Signup key="signup" />}
/>
          <Route path="/services" element={<Services userName={userName} />} />
          <Route path="/events" element={<Events userName={userName} />} />
          <Route path="/about" element={<About userName={userName}  />} />
          <Route path="/contact" element={<Contact userName={userName} />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
      </div>

      {/* Conditionally render the Footer */}
      <ConditionalFooter />
      </div>
      </div>      
    </BrowserRouter>
  );
};

export default App;
