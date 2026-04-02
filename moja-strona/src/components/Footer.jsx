import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a122b] text-white pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* Background Decor */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#5846df]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Kolumna 1: O Agencji */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              arcadioss
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tworzymy nowoczesne strony internetowe i strategie digital, które pomagają markom rosnąć w cyfrowym świecie. Postaw na jakość i technologię.
            </p>
          </div>

          {/* Kolumna 2: Nawigacja */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5846df]">Nawigacja</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              
              <li><Link to="/cennik-stron-internetowych" className="hover:text-white transition-colors">Cennik</Link></li>
              <li><Link to="tworzenie-stron-internetowych" className="hover:text-white transition-colors">Tworzenie stron internetowych</Link></li>
              <li><Link to="/administracja-stron-internetowych" className="hover:text-white transition-colors">Administracja stron internetowych</Link></li>
              <li><Link to="/sklepy-internetowe" className="hover:text-white transition-colors">Sklepy internetowe</Link></li>
              <li><Link to="/tworzenie-stron-internetowych-opole" className="hover:text-white transition-colors">Strony www Opole</Link></li>






            </ul>
          </div>

          {/* Kolumna 3: Kontakt */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5846df]">Kontakt</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex flex-col">
                <span className="text-xs text-gray-600 uppercase">Zadzwoń</span>
                <a href="tel:603959280" className="text-white font-medium hover:text-[#5846df] transition-colors">+48 603 959 280</a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs text-gray-600 uppercase">Napisz</span>
                <a href="mailto:kontakt@arcadiosspl" className="text-white font-medium hover:text-[#5846df] transition-colors">kontakt@arcadiosspl</a>
              </li>
            </ul>
          </div>

          {/* Kolumna 4: Social Media */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#5846df]">Social Media</h4>
            <div className="flex gap-4">
              {[
                { label: 'FB', url: 'https://www.facebook.com/arcadiosspl' },
                { label: 'IG', url: 'https://www.instagram.com/arcadiosspl' }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold hover:bg-[#5846df] hover:border-[#5846df] transition-all duration-300"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Dolna belka: Prawa i dokumenty */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {currentYear} arcadioss Wszelkie prawa zastrzeżone.
          </p>
          
          <div className="flex gap-8 text-xs font-medium text-gray-500">
            <Link to="/polityka-prywatnosci" className="hover:text-white transition-colors">
              Polityka Prywatności
            </Link>
            <Link to="/regulamin" className="hover:text-white transition-colors">
              Regulamin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}