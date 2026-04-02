import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ja from "../assets/ja.webp";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export default function Lokal() {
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

  const localFeatures = [
    {
      title: "Lokalny Partner w Opolu",
      desc: "Jesteśmy stąd! Rozumiemy lokalny rynek i mentalność klientów. Możemy spotkać się na żywo, aby omówić Twój projekt przy dobrej kawie.",
      icon: "🤝"
    },
    {
      title: "Lokalne Pozycjonowanie (Local SEO)",
      desc: "Strona internetowa Opole to nie tylko wizytówka, to maszyna do zdobywania klientów z Twojej okolicy. Zoptymalizujemy Cię pod Google Maps.",
      icon: "📍"
    },
    {
      title: "Szybka Komunikacja",
      desc: "Brak barier komunikacyjnych i opóźnień. Jesteśmy w tej samej strefie czasowej, w tym samym mieście. Twój projekt jest zawsze pod kontrolą.",
      icon: "⚡"
    }
  ];

  const faqData = [
    {
      q: "Czy możemy spotkać się na żywo w Opolu?",
      a: "Oczywiście! Choć strony www tworzenie to proces cyfrowy, bardzo cenimy sobie relacje z lokalnymi przedsiębiorcami. Chętnie umówimy się na spotkanie w Opolu lub okolicach, aby omówić szczegóły Twojego biznesu."
    },
    {
      q: "Dlaczego projektowanie stron internetowych Opole warto zlecić lokalnie?",
      a: "Współpraca z lokalną agencją to przede wszystkim lepsza komunikacja i znajomość specyfiki regionalnego rynku. Wiemy, jak docierać do klientów w naszym województwie."
    },
    {
      q: "Ile kosztuje strona internetowa w Opolu?",
      a: "Nasze ceny są konkurencyjne i dostosowane do polskich realiów. Proste strony internetowe Opole zaczynają się od 2000 zł, a wycena zależy od skomplikowania projektu. Sprawdź naszą zakładkę Cennik po więcej szczegółów."
    },
    {
      q: "Czy pomagacie z wizytówką Google Moja Firma?",
      a: "Tak! Projektowanie stron internetowych opole łączymy z optymalizacją wizytówki w Google Maps, abyś pojawiał się jak najwyżej, gdy ktoś w okolicy szuka Twoich usług."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Strony Internetowe Opole | Tworzenie i Projektowanie Stron WWW</title>
        <meta 
          name="description" 
          content="Profesjonalne tworzenie stron internetowych Opole. Zbuduj silną pozycję w sieci i zdobądź lokalnych klientów. Zobacz nasze nowoczesne strony WWW!" 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/strony-internetowe-opole" />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth pt-24 pb-12">
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/15 blur-[120px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
        </div>

        {/* --- HERO SECTION --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
              Twój lokalny partner IT
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              Tworzenie stron internetowych <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">
                Opole
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Szukasz rzetelnego wykonawcy ze swojej okolicy? Oferujemy profesjonalne <b>projektowanie stron internetowych Opole</b> dla lokalnych firm. Przekształcamy pomysły w nowoczesne witryny, które generują zyski.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/kontakt" className="px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 text-center">
                Darmowa wycena w Opolu
              </Link>
              
            </div>
          </div>
             <div className="lg:w-1/2 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-2xl blur opacity-25"></div>
          <div className="relative aspect-square">
            <img 
              src={ja} 
              alt="Arkadiusz Kowalski strony www" 
              width={600}
              height={600}
              fetchpriority="high" 
              loading="eager" 
              className="rounded-2xl shadow-2xl w-full h-full mx-auto object-cover hero-lcp-image" 
            />
            <div className="absolute -bottom-6 -left-6 bg-[#121a44]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl  hidden sm:block">
              <p className="text-3xl font-bold">3 lata doświadczenia</p>
              <p className="text-xs text-gray-400 uppercase tracking-widest">W projektowaniu stron i sklepów internetowych</p>
            </div>
          </div>
        </div>
        </section>

        {/* --- FEATURES BLOCK --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Dlaczego warto wybrać agencję z Opola?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Wybierając lokalnego partnera, zyskujesz pewność, szybkość działania i lepsze zrozumienie Twoich klientów.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {localFeatures.map((item, index) => (
              <div key={index} className="bg-white/[0.02] border border-white/10 p-8 rounded-[2rem] hover:border-[#5846df]/50 transition-all group">
                <div className="text-4xl mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-[#5846df]/10 border border-[#5846df]/30">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO RICH TEXT (Local Focus) --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-12 border-t border-white/10 text-center">
           <h2 className="text-2xl font-bold mb-6">Strony WWW Opole – Twój biznes w sieci</h2>
           <p className="text-gray-400 leading-relaxed mb-4 text-sm md:text-base text-justify">
             Internet to obecnie pierwsze miejsce, do którego zaglądają Twoi potencjalni klienci z województwa opolskiego. <b>Tworzenie stron internetowych Opole</b> to inwestycja w wizerunek i widoczność. Jeśli Twoja <b>strona internetowa Opole</b> nie wyświetla się na pierwszej stronie wyników wyszukiwania, oddajesz klientów konkurencji. Zajmujemy się procesem, jakim jest <b>strony www tworzenie</b> od podstaw, kładąc ogromny nacisk na szybkość ładowania i nowoczesny UX.
           </p>
           <p className="text-gray-400 leading-relaxed text-sm md:text-base text-justify">
             Skuteczne <b>projektowanie stron internetowych Opole</b> opiera się na analizie branży. Niezależnie czy prowadzisz restaurację w centrum miasta, warsztat samochodowy, czy biuro rachunkowe – <b>strony internetowe Opole</b> to narzędzia zaprojektowane specjalnie dla Ciebie. Odpowiadamy za profesjonalne <b>strony www Opole</b>, które są gotowe do walki o najwyższe pozycje w lokalnych wynikach wyszukiwania. Zaufaj nam i zbuduj swoją cyfrową wizytówkę.
           </p>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Lokalne pytania - FAQ</h2>
            <p className="text-gray-400">Najczęstsze pytania klientów z Opola i okolic.</p>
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