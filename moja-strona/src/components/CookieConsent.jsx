import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Sprawdzamy, czy użytkownik podjął już decyzję (wcześniej zapisane w przeglądarce)
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  // Funkcja uniwersalna do aktualizacji GTM
  const updateConsent = (status) => {
    // Ustawiamy Consent Mode v2 za pomocą globalnej funkcji gtag (jeśli jest zainstalowana)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        'analytics_storage': status,
        'ad_storage': status,
        'ad_user_data': status,
        'ad_personalization': status
      });
    } else {
      // Opcjonalny fallback na standardowy dataLayer
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'cookie_consent_update',
        consent_status: status
      });
    }
  };

 const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'granted');
    updateConsent('granted');
    
    // DODAJ TO: Informujemy GTM, że zgoda właśnie została udzielona
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'consent_granted'
    });
    
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'denied');
    updateConsent('denied');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#121a44]/95 backdrop-blur-md border-t border-[#5846df]/30 p-6 z-[100] text-white shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="text-sm text-gray-300 lg:w-2/3">
          <p className="mb-2 text-lg font-bold text-white">Szanujemy Twoją prywatność 🍪</p>
          <p className="leading-relaxed">
            Używamy plików cookies, aby zapewnić Ci najlepsze doświadczenia na naszej stronie, analizować ruch oraz dostosowywać treści reklamowe. Możesz zarządzać swoimi preferencjami lub dowiedzieć się więcej z naszej{' '}
            <Link to="/polityka-prywatnosci" className="text-[#8b7df0] hover:text-white transition-colors underline underline-offset-4">
              Polityki Prywatności
            </Link>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
          <button 
            onClick={handleDecline}
            className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors text-sm font-medium w-full sm:w-auto text-center"
          >
            Tylko niezbędne
          </button>
          <button 
            onClick={handleAccept}
            className="px-6 py-3 rounded-xl bg-[#5846df] hover:bg-[#452ecf] shadow-lg shadow-[#5846df]/30 transition-all hover:-translate-y-0.5 text-sm font-bold w-full sm:w-auto text-center"
          >
            Akceptuję wszystkie
          </button>
        </div>
      </div>
    </div>
  );
}