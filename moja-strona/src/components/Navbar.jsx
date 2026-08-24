import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false); // Dla Desktop (hover)
  const [isMobileToolsOpen, setIsMobileToolsOpen] = useState(false); // Dla Mobile (click)

  // Blokowanie scrolla przy otwartym menu mobilnym
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    if (!isOpen) setIsMobileToolsOpen(false);
  }, [isOpen]);

  const navLinkStyles = ({ isActive }) =>
    `relative text-sm uppercase tracking-[0.15em] font-bold transition-all duration-300 ${
      isActive ? "text-[#5846df]" : "text-white/80 hover:text-white"
    }`;

  const mobileLinkStyles = "text-[#0a122b] text-3xl font-black uppercase";

  return (
    <>
      {/* Belka Navigacyjna */}
      <nav className="absolute top-0 w-full z-[120] py-8 bg-transparent">
        <div className="max-w-7xl mx-auto px-6 flex  justify-between md:justify-end items-center">
          <NavLink to="/" className="md:hidden z-[130]">
     <p className="text-white font-bold text-3xl ">arcadioss</p>
     
    </NavLink>
          {/* --- DESKTOP MENU --- */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkStyles}>Start</NavLink>
            <NavLink to="/opinie" className={navLinkStyles}>Opinie</NavLink>
            <NavLink to="/portfolio" className={navLinkStyles}>Portfolio</NavLink>
            
            {/* Dropdown Narzędzia */}
            <div 
              className="relative"
              onMouseEnter={() => setIsToolsOpen(true)}
              onMouseLeave={() => setIsToolsOpen(false)}
            >
              <button className={`flex items-center gap-2 ${navLinkStyles({ isActive: false })} cursor-default py-2`}>
                Narzędzia
                <span className={`text-[10px] transition-transform duration-300 ${isToolsOpen ? "rotate-180" : ""}`}>▼</span>
              </button>

              {/* Kontener na wszystkie narzędzia */}
              <div className={`
                absolute top-full right-0 mt-2 w-72 p-3 bg-[#121a44]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-300 flex flex-col gap-1
                ${isToolsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"}
              `}>
                
                {/* Narzędzie 1: QR */}
                <NavLink 
                  to="/bezplatne-narzedzie-do-generowania-kodow-qr" 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#8b7df0]">Generator QR</p>
                  </div>
                </NavLink>

                <div className="h-px bg-white/5 mx-2" />

                {/* Narzędzie 2: Waluty */}
                <NavLink 
                  to="/bezplatny-kalkukator-walut" 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#8b7df0]">Kalkulator walut</p>
                  </div>
                </NavLink>

                <div className="h-px bg-white/5 mx-2" />

                {/* Narzędzie 3: Kompresor zdjęć */}
                <NavLink 
                  to="/bezplatny-kompresor-zdjec" 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#8b7df0]">Kompresor zdjęć</p>
                  </div>
                </NavLink>
                                <div className="h-px bg-white/5 mx-2" />

                    {/* Narzędzie 4: Koszty pracodawcy */}
                <NavLink 
                  to="/koszty" 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#8b7df0]">Koszty pracodawcy</p>
                  </div>
                </NavLink>
                                                <div className="h-px bg-white/5 mx-2" />
                                                <NavLink 
                  to="/brutto" 
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-[#8b7df0]">Kalkulator brutto netto</p>
                  </div>
                </NavLink>


              </div>
            </div>

            <NavLink to="/blog" className={navLinkStyles}>Blog</NavLink>
            <NavLink to="/certyfikaty" className={navLinkStyles}>Certyfikaty</NavLink>
            <NavLink to="/kontakt" className={navLinkStyles}>Kontakt</NavLink>
            <NavLink to="/ebook" className={navLinkStyles}>Darmowy ebook</NavLink>
            <NavLink to="/kontakt" className="bg-[#5846df] text-white text-xs font-bold py-3.5 px-7 rounded-full hover:scale-105 transition-all shadow-lg shadow-[#5846df]/20">
              DARMOWA WYCENA
            </NavLink>
          </div>

          {/* Przycisk Hamburgera */}
          <button aria-label="Menu" onClick={() => setIsOpen(!isOpen)} className="relative z-[130] md:hidden p-2">
            <div className="w-8 h-5 flex flex-col justify-between">
              <span className={`w-full h-1 rounded-full transition-all duration-300 ${isOpen ? "bg-[#0a122b] rotate-45 translate-y-2" : "bg-white"}`} />
              <span className={`w-full h-1 bg-white rounded-full transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`} />
              <span className={`w-full h-1 rounded-full transition-all duration-300 ${isOpen ? "bg-[#0a122b] -rotate-45 -translate-y-2" : "bg-white"}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* --- MENU MOBILNE --- */}
      <div className={`fixed inset-0 bg-white z-[110] transition-transform duration-500 ease-in-out md:hidden ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex flex-col items-center justify-center h-full gap-6 text-center px-6 overflow-y-auto pt-20">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Start</NavLink>
          <NavLink to="/opinie" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Opinie</NavLink>
          <NavLink to="/portfolio" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Portfolio</NavLink>
          
          {/* Mobilny Akordeon Narzędzia */}
          <div className="w-full flex flex-col items-center">
            <button 
              onClick={() => setIsMobileToolsOpen(!isMobileToolsOpen)}
              className={`${mobileLinkStyles} flex items-center gap-4`}
            >
              Narzędzia
              <span className={`text-xl transition-transform duration-300 ${isMobileToolsOpen ? "rotate-180" : ""}`}>▼</span>
            </button>
            
            <div className={`
              overflow-hidden transition-all duration-300 ease-in-out w-full flex flex-col gap-3
              ${isMobileToolsOpen ? "max-h-80 opacity-100 mt-6" : "max-h-0 opacity-0"}
            `}>
              <NavLink 
                to="/bezplatne-narzedzie-do-generowania-kodow-qr" 
                onClick={() => setIsOpen(false)}
                className="inline-block py-3 px-6 bg-[#5846df]/10 text-[#5846df] rounded-full text-lg font-bold uppercase"
              >
                Generator QR
              </NavLink>
              <NavLink 
                to="/bezplatny-kalkukator-walut" 
                onClick={() => setIsOpen(false)}
                className="inline-block py-3 px-6 bg-[#5846df]/10 text-[#5846df] rounded-full text-lg font-bold uppercase"
              >
                 Kalkulator walut
              </NavLink>
              <NavLink 
                to="/bezplatny-kompresor-zdjec" 
                onClick={() => setIsOpen(false)}
                className="inline-block py-3 px-6 bg-[#5846df]/10 text-[#5846df] rounded-full text-lg font-bold uppercase"
              >
                 Kompresor zdjęć
              </NavLink>
              <NavLink 
                to="/koszty" 
                onClick={() => setIsOpen(false)}
                className="inline-block py-3 px-6 bg-[#5846df]/10 text-[#5846df] rounded-full text-lg font-bold uppercase"
              >
                 Koszty pracodawcy
              </NavLink>
              <NavLink 
                to="/brutto" 
                onClick={() => setIsOpen(false)}
                className="inline-block py-3 px-6 bg-[#5846df]/10 text-[#5846df] rounded-full text-lg font-bold uppercase"
              >
                 Kalkulator brutto netto
              </NavLink>
            </div>
          </div>
          
          <NavLink to="/blog" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Blog</NavLink>
          <NavLink to="/certyfikaty" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Certyfikaty</NavLink>
          <NavLink to="/kontakt" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Kontakt</NavLink>
          <NavLink to="/ebook" onClick={() => setIsOpen(false)} className={mobileLinkStyles}>Darmowy ebook</NavLink>

          <div className="h-px w-16 bg-[#0a122b]/10 my-4" />
          <a href="tel:603959280" className="text-[#5846df] font-black text-2xl">+48 603 959 280</a>
        </div>
      </div>
    </>
  );
}