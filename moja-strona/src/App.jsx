import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Opinie from "./pages/Opinie";
import Navbar from "./components/Navbar";
import CookieConsent from "./components/CookieConsent";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Politykaprywatnosci from "./pages/Politykaprywatnosci";
import Regulamin from "./pages/Regulamin";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Portfolio from "./pages/Portfolio";
import Certyfikaty from "./pages/Certyfikaty";
import Sales from "./pages/Sales";
import Qr from "./pages/Qr";
import Waluty from "./pages/Waluty"
import Zdjecia from "./pages/Zdjecia"
import Koszty from "./pages/Koszty"
import Brutto from "./pages/Brutto"
import Cennik from "./pages/Cennik"
import Strony from "./pages/Strony"
import Sklepy from "./pages/Sklepy"
import Lokal from "./pages/Lokal"
import Administracja from "./pages/Administracja";
import Ebook from "./pages/Ebook";
import Elektryk from "./pages/Elektryk";
import Fotograf from "./pages/Fotograf";
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
// Komponent do resetowania scrolla
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Komponent zarządzający widocznością globalnych elementów
function LayoutManager({ children }) {
  const location = useLocation();
  
  // Definiujemy ścieżki, na których ma NIE BYĆ Navbaru i Footeru
const isSalesPage = location.pathname === "/sales" || location.pathname === "/ebook" || location.pathname === "/elektryk-opole" || location.pathname === "/fotograf-opole";

  

  return (
    <>
    <GoogleReCaptchaProvider reCaptchaKey="6LepiZksAAAAAHWNqJJDaY49MMaEAfSaJaMnBX-g">
      <ScrollToTop />
      {/* Pokazuj Navbar tylko jeśli NIE JESTEŚMY na /sales lub /ebook */}
      {!isSalesPage && <Navbar className="w-full" />}
      
      <main>
        {children}
      </main>
      
      {/* Pokazuj Footer tylko jeśli NIE JESTEŚMY na /sales lub /ebook */}
      {!isSalesPage && <Footer />}

      {/* Komponent z ciasteczkami - renderuje się globalnie */}
      <CookieConsent />
      </GoogleReCaptchaProvider>
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
    <BrowserRouter>
      <LayoutManager>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/opinie" element={<Opinie />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/regulamin" element={<Regulamin />} />
          <Route path="/polityka-prywatnosci" element={<Politykaprywatnosci />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/certyfikaty" element={<Certyfikaty />} />
          <Route path="/ebook" element={<Ebook />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/bezplatne-narzedzie-do-generowania-kodow-qr" element={<Qr/>}></Route>
          <Route path="/bezplatny-kalkukator-walut" element={<Waluty/>}></Route>
            <Route path="/bezplatny-kompresor-zdjec" element={<Zdjecia/>}></Route>
            <Route path="/koszty" element={<Koszty/>}></Route>
            <Route path="/brutto" element={<Brutto/>}></Route>
            <Route path="/cennik-stron-internetowych" element={<Cennik/>}></Route>
             <Route path="/tworzenie-stron-internetowych" element={<Strony/>}></Route>
              <Route path="/administracja-stron-internetowych" element={<Administracja/>}></Route>
              <Route path="/sklepy-internetowe" element={<Sklepy/>}></Route>
              <Route path="/tworzenie-stron-internetowych-opole" element={<Lokal/>}></Route>
              <Route path="/elektryk-opole" element={<Elektryk/>}></Route>
              <Route path="/fotograf-opole" element={<Fotograf/>}></Route>

        </Routes>
      </LayoutManager>
    </BrowserRouter>
    </HelmetProvider>
    
  );
}