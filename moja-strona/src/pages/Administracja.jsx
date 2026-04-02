import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export default function Administracja() {
const { executeRecaptcha } = useGoogleReCaptcha();
    const [status, setStatus] = useState({ type: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
  
    const handleSubmit = useCallback(async (e) => {
      e.preventDefault();
      
      if (!executeRecaptcha) {
        setStatus({ type: "error", message: "ReCaptcha nie jest gotowa. Spróbuj za chwilę." });
        return;
      }
  
      setIsSubmitting(true);
      setStatus({ type: "", message: "" });
  
      try {
        const token = await executeRecaptcha("contact_form");
  
        const formData = {
          name: e.target.name.value,
          surname: e.target.surname.value,
          email: e.target.email.value,
          phone: e.target.phone.value,
          captchaToken: token,
        };
  
        const response = await fetch("https://www.arcadioss.pl/contact.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
  
        const result = await response.json();
  
        if (result.status === "success") {
           window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'event': 'form_submission_success'
});
          setStatus({ type: "success", message: "Wiadomość wysłana pomyślnie! Przekierowuję do kalendarza..." });
          e.target.reset();
          
          // NOWOŚĆ: Otwarcie Calendly w nowej karcie po udanej wysyłce
          window.open("https://calendly.com/arkadiuszkowalski01/30min", "_blank");
          
        } else {
          setStatus({ type: "error", message: result.message || "Wystąpił błąd." });
        }
      } catch (error) {
        setStatus({ type: "error", message: "Błąd połączenia z serwerem." });
      } finally {
        setIsSubmitting(false);
      }
    }, [executeRecaptcha]);


  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const services = [
    {
      title: "Administracja stron internetowych",
      desc: "Zdejmiemy z Twoich barków techniczne aspekty prowadzenia stron internetowych. Zapewniamy bezpieczeństwo, kopie zapasowe i pełne administrowanie strony internetowej.",
      icon: "🛠️"
    },
    {
      title: "Optymalizacja strony internetowej",
      desc: "Twoja strona ładuje się zbyt długo? Przeprowadzona przez nas optymalizacja stron www poprawi wyniki Core Web Vitals i pozycję w Google.",
      icon: "🚀"
    },
    {
      title: "Audyt strony internetowej",
      desc: "Profesjonalny audyt strony www to pierwszy krok do sukcesu. Sprawdzimy błędy techniczne, UX oraz SEO, wskazując obszary do natychmiastowej poprawy.",
      icon: "📋"
    },
    {
      title: "Modernizacja i aktualizacja",
      desc: "Twoja witryna wygląda na przestarzałą? Modernizacja stron internetowych oraz regularna aktualizacja strony internetowej pozwoli Ci zostać przed konkurencją.",
      icon: "🔄"
    },
    {
      title: "Serwis i naprawa stron",
      desc: "Nagła awaria? Naprawa strony internetowej to u nas priorytet. Oferujemy szybki serwis stron internetowych i usuwanie złośliwego oprogramowania.",
      icon: "🩹"
    },
    {
      title: "Obsługa strony internetowej",
      desc: "Bieżące wprowadzanie treści, zmiana cenników czy dodawanie nowych zdjęć. Kompleksowa obsługa stron internetowych dla firm, które cenią swój czas.",
      icon: "👨‍💻"
    }
  ];

  const faqData = [
    {
      q: "Audyt strony internetowej – co to właściwie jest?",
      a: "Audyt strony internetowej to szczegółowa analiza witryny pod kątem technicznym, treściowym i wydajnościowym. Pozwala wykryć błędy, które blokują Twoją stronę przed wysokimi pozycjami w wyszukiwarce Google."
    },
    {
      q: "Ile kosztuje audyt strony internetowej? Cena i zakres.",
      a: "Audyt strony internetowej cena zależy od wielkości serwisu. Podstawowa analiza zaczyna się od kilkuset złotych, natomiast kompleksowy audyt stron internetowych dla dużych portali wyceniany jest indywidualnie."
    },
    {
      q: "Dlaczego optymalizacja stron internetowych jest ważna?",
      a: "Optymalizacja strony www wpływa bezpośrednio na szybkość jej ładowania. Użytkownicy opuszczają strony, które ładują się dłużej niż 3 sekundy. Optymalizacja strony to także niższy koszt reklam Google Ads i lepsze SEO."
    },
    {
      q: "Czy prowadzicie stałe administrowanie strony internetowej? Cennik.",
      a: "Tak, oferujemy stałe pakiety na prowadzenie stron internetowych. Administrowanie strony internetowej cennik zależy od liczby godzin wsparcia w miesiącu. Skontaktuj się z nami po indywidualną ofertę."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Administracja, Optymalizacja i Audyt Stron Internetowych | Serwis WWW</title>
        <meta 
          name="description" 
          content="Zadbamy o Twoją witrynę! Oferujemy profesjonalny audyt strony, optymalizację szybkości oraz modernizację stron internetowych. Sprawdź nasz serwis i administrację." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/administracja-stron" />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth pt-24">
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[20%] w-[40%] h-[40%] rounded-full bg-[#3b82f6]/10 blur-[120px]" />
          <div className="absolute bottom-[10%] left-[10%] w-[30%] h-[30%] rounded-full bg-[#5846df]/10 blur-[100px]" />
        </div>

        {/* --- HERO SECTION --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
            Serwis i Wsparcie Techniczne
          </span>
          <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Optymalizacja i <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">administracja stron</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Twoja strona potrzebuje odświeżenia lub profesjonalnej opieki? Oferujemy kompleksową <b>obsługę strony internetowej</b>, od technicznego <b>audytu stron www</b>, przez <b>modernizację</b>, aż po bieżącą <b>aktualizację strony internetowej</b>.
          </p>
        </section>

        {/* --- SERVICES GRID --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white/[0.03] border border-white/10 p-8 rounded-[2rem] hover:border-[#5846df]/50 transition-all group shadow-xl">
                <div className="text-4xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#8b7df0] transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO CONTENT SECTION --- */}
        <section className="relative z-10 max-w-5xl mx-auto px-6 py-20 bg-[#121a44]/40 rounded-[3rem] border border-white/5 my-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Dlaczego profesjonalne zarządzanie stroną internetową jest kluczowe?</h2>
          <div className="grid md:grid-cols-2 gap-12 text-gray-400 text-sm md:text-base leading-relaxed">
            <div>
              <p className="mb-4">
                Wielu właścicieli firm zapomina, że <b>aktualizacja stron internetowych</b> to fundament bezpieczeństwa. Brak regularnych prac serwisowych sprawia, że <b>prowadzenie stron internetowych</b> staje się ryzykowne, a witryna staje się podatna na ataki. Nasza <b>administracja strony internetowej</b> gwarantuje Ci spokój i ciągłość działania biznesu.
              </p>
              <p>
                Jeśli Twoja strona działa wolno, konieczna jest <b>optymalizacja stron www</b>. Poprzez <b>audyt strony</b> wyłapujemy wąskie gardła, a następnie wdrażamy zmiany, które realnie przekładają się na <b>optymalizację strony internetowej</b> pod kątem szybkości i wygody użytkownika (UX).
              </p>
            </div>
            <div>
              <p className="mb-4">
                <b>Modernizacja strony internetowej</b> to nie tylko zmiana wyglądu. To przede wszystkim dostosowanie jej do nowych standardów Google. <b>Audyt stron internetowych</b>, który wykonujemy, skupia się na parametrach technicznych, które decydują o Twojej widoczności.
              </p>
              <p>
                Każda osoba, która profesjonalnie <b>zarządza stroną internetową</b>, wie, że <b>optymalizacja strony www</b> to proces ciągły. Dlatego oferujemy nie tylko jednorazowy <b>audyt stron</b>, ale stałą opiekę i <b>modernizację stron internetowych</b>, by Twój biznes rósł każdego dnia.
              </p>
            </div>
          </div>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Serwis i optymalizacja - FAQ</h2>
            <p className="text-gray-400">Dowiedz się więcej o audytach i technicznej obsłudze stron.</p>
          </div>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="group border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02] hover:bg-white/[0.04] transition-all">
                <button onClick={() => toggleFaq(i)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
                  <span className="text-lg font-bold group-hover:text-[#8b7df0] transition-colors">{faq.q}</span>
                  <span className={`text-2xl transition-transform duration-300 ${openFaq === i ? 'rotate-45 text-[#5846df]' : 'text-gray-600'}`}>+</span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- CTA SECTION --- */}
          <div className="grid lg:grid-cols-1 px-4 lg:px-32 mx-auto lg:mx-32">
        {/*Formularz */}
        <div className="h-full items-center justify-center">
          <form onSubmit={handleSubmit} className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl space-y-6 backdrop-blur-sm relative flex flex-col">
            <div className="space-y-4">
              {/* WIERSZ 1: Imię i Nazwisko */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Imię</label>
                  <input name="name" type="text" required placeholder="Jan" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5846df] outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Nazwisko</label>
                  <input name="surname" type="text" required placeholder="Kowalski" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5846df] outline-none transition-colors" />
                </div>
              </div>

              {/* WIERSZ 2: Email */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Email</label>
                <input name="email" type="email" required placeholder="kontakt@arcadioss.pl" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5846df] outline-none transition-colors" />
              </div>

              {/* WIERSZ 3: Numer telefonu */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Numer telefonu</label>
                <input name="phone" type="tel" required placeholder="+48 000 000 000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5846df] outline-none transition-colors" />
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#5846df] hover:bg-[#452ecf] disabled:bg-gray-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#5846df]/20 flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Wysyłanie..." : "Umów się na spotkanie"}
              </button>

              {status.message && (
                <div className={`text-center p-3 rounded-xl text-sm ${status.type === "success" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                  {status.message}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
      </div>
    </>
  );
}