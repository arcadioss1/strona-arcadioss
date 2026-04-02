import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export default function Sales() {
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

  return (
    <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 font-sans">
      
      {/* 1. HERO SECTION - POTĘŻNY HOOK */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#5846df]/10 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#8b7df0] font-bold uppercase tracking-[0.2em] text-sm mb-6 block">
            Dla przedsiębiorców, którzy chcą przestać tracić klientów
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8">
            Twoja strona internetowa <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#f9cb28]">odpycha klientów?</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Większość stron to martwe wizytówki. My budujemy maszynę do sprzedaży, która pracuje, gdy Ty śpisz.
          </p>

          {/* 2. VIDEO VSL - SERCE LEJKA */}
          <div className="relative group max-w-3xl mx-auto rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 aspect-video bg-black">
             {/* Tu docelowo wstawiasz iframe z YouTube/Vimeo/Loom */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all cursor-pointer">
               <div className="w-20 h-20 bg-[#5846df] rounded-full flex items-center justify-center pl-2 shadow-[0_0_30px_rgba(88,70,223,0.5)] group-hover:scale-110 transition-transform">
                  <span className="text-3xl">▶</span>
               </div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200" 
              alt="Video Thumbnail" 
              className="w-full h-full object-cover opacity-60"
            />
          </div>
          <p className="mt-6 text-sm text-gray-500 italic">Obejrzyj to 2-minutowe wideo, aby dowiedzieć się, jak skalujemy biznesy online.</p>
        </div>
      </section>

      {/* 3. PROBLEM - UDERZENIE W PUNKTY BÓLU */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">Czy rozpoznajesz te problemy?</h2>
              <div className="space-y-6">
                {[
                  { p: "Twoja strona ładuje się wieczność, a klienci uciekają do konkurencji.", i: "⌛" },
                  { p: "Wydajesz pieniądze na reklamy, ale nikt nie dzwoni i nie kupuje.", i: "💸" },
                  { p: "Wstydzisz się wysłać link do swojej strony potencjalnemu kontrahentowi.", i: "🙈" },
                  { p: "Strona nie wyświetla się poprawnie na telefonach.", i: "📱" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-colors">
                    <span className="text-2xl">{item.i}</span>
                    <p className="text-gray-300 font-medium">{item.p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 bg-[#5846df]/10 rounded-[3rem] border border-[#5846df]/20">
              <h3 className="text-2xl font-bold mb-6 text-[#8b7df0]">Fakty są brutalne:</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Masz tylko **3 sekundy**, aby zatrzymać klienta. Jeśli Twoja strona jest wolna, nieintuicyjna lub wygląda na przestarzałą – właśnie straciłeś pieniądze.
              </p>
              <p className="text-lg text-gray-300 font-bold italic">
                Nie potrzebujesz ładnej strony. Potrzebujesz strony, która DZIAŁA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROZWIĄZANIE - TWÓJ PRODUKT */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-6">Mamy rozwiązanie Twoich problemów</h2>
          <div className="h-2 w-24 bg-[#5846df] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { t: "Ekstremalna Szybkość", d: "Używamy technologii React, dzięki której Twoja strona działa natychmiastowo.", icon: "⚡" },
            { t: "Psychologia Sprzedaży", d: "Projektujemy układ strony (UX) tak, aby prowadził klienta prosto do zakupu.", icon: "🧠" },
            { t: "Wsparcie 24/7", d: "Nie zostawiamy Cię po wdrożeniu. Dbamy o bezpieczeństwo i aktualizacje.", icon: "🛠️" }
          ].map((feature, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 hover:border-[#5846df] transition-all duration-500">
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h4 className="text-2xl font-bold mb-4">{feature.t}</h4>
              <p className="text-gray-400 leading-relaxed">{feature.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEKCJA 2: Formularz i Mapa */}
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

      {/* 6. FINAL CTA - ZAMKNIĘCIE SPRZEDAŻY */}
      <section className="py-32 px-6">
      </section>

    </div>
  );
}