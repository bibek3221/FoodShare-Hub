
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";
import Home from './pages/Home 2';
import Contact from './pages/Contact';
import SocialPost from './pages/SocialPost';
import Footer from './components/Footer';
import Header from './components/Header';
import Donate from './pages/Donate';
import React, { useEffect, useState } from 'react';
import DonateForm from './components/Donation/DonateForm';
import Login from "./pages/Auth/Login";
import VerifyEmail from "./pages/Auth/VerifyEmail";
import RegistrationForm from "./pages/Auth/Registation";
import FoodHubs from "./pages/FoodHubs";
import Admin from "./pages/Dashborad/Admin";
import CenterOwnerdashborad from "./pages/Dashborad/CenterOwner";
import DonationThankYouPage from "./pages/DonationThankU";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPasswordPage from "./pages/Auth/ResetPassword";


// Layout Logic for Header/Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const noHeaderFooterPaths = ["/login", "/registation", "/admin", "/donateThanku", "/donateform", "/admin", "/centerOwner" , "/verifyEmail" , "/reset-password" , "/forgotpassword"];
  const showHeaderFooter = !noHeaderFooterPaths.some((path) =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {showHeaderFooter && <Header />}
      {children}
      {showHeaderFooter && <Footer />}
    </>
  );
};

const App = () => {

  return (
    <Router>
      <Layout>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/newsfeed" element={<SocialPost />} />
          <Route path="/foodhubs" element={<FoodHubs />} />

          <Route path="/verifyEmail" element={<VerifyEmail/>} />
          <Route path="/forgotpassword" element={<ForgotPassword/>} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage/>} />

          <Route path="/donate" element={<Donate />} />
          <Route path="/donateform" element={<DonateForm />} />
          <Route path="/donateThanku" element={<DonationThankYouPage />} />

          {/* Login & registation */}
          <Route path="/login" element={<Login />} />
          <Route path="/registation" element={<RegistrationForm />} />

          {/* dashboards */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/centerOwner" element={<CenterOwnerdashborad />} />

          {/* Fallback route */}
          <Route path="*" element={<Home />} />

        </Routes>
      </Layout>
    </Router>
  );
};

export default App;