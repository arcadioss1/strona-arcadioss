import React, { useState, useCallback } from "react";
import ja from "../assets/ja.webp";
import { Helmet } from "react-helmet-async";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export default function Contact() {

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
  return (
    <>
      <Helmet>
        <title>Kontakt | Arkadiusz Kowalski - Tworzenie Stron Internetowych</title>
        <meta name="description" content="Masz pytania dotyczące nowej strony internetowej lub sklepu internetowego? Skontaktuj się ze mną telefonicznie lub mailowo. Porozmawiajmy o Twoim sukcesie w sieci!" />
        <link rel="canonical" href="https://www.arcadioss.pl/kontakt" />
      </Helmet>
      
      <div className="min-h-screen bg-[#0a122b] text-white pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#5846df]/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#3b82f6]/10 blur-[100px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* SEKCJA 1: Tekst, Przyciski i Zdjęcie */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Lewa kolumna: Tekst i Info */}
            <div className="space-y-12">
              <div>
                <span className="text-[#5846df] font-bold tracking-widest uppercase text-sm">Kontakt</span>
                <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mt-4 mb-6">
                  Porozmawiajmy o Twoim <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">sukcesie</span>
                </h1>
                <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                  Masz pytania dotyczące strategii? Chcesz wiedzieć, jak możemy zwiększyć Twoje zasięgi? Jesteśmy gotowi do działania.
                </p>
              </div>

              {/* Przyciski Kontaktowe */}
              <div className="space-y-4 pt-6 max-w-md">
                {/* Sekcja Telefon */}
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-gray-400 uppercase tracking-widest ml-1">Masz pytania?</p>
                  <a
                    href="tel:603959280"
                    className="flex items-center justify-center gap-3 px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 hover:-translate-y-1 text-center"
                  >
                    <span>📞</span>
                    <span>Zadzwoń: +48 603 959 280</span>
                  </a>
                </div>

                {/* Sekcja Email */}
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-gray-400 uppercase tracking-widest ml-1">Napisz do nas</p>
                  <a
                    href="mailto:kontakt@arcadioss.pl"
                    className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 hover:border-[#5846df]/50 text-white font-bold rounded-xl transition-all hover:bg-white/10 hover:-translate-y-1 text-center"
                  >
                    <span>✉️</span>
                    <span>kontakt@arcadioss.pl</span>
                  </a>
                </div>
              </div>
            </div>
          
            {/* Prawa kolumna: Zdjęcie */}
            <div className="relative">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-2xl blur opacity-25"></div>
                <div className="relative">
                  <img src={ja} alt="Ekspert od tworzenia stron internetowych" className="rounded-2xl shadow-2xl w-full max-w-md lg:max-w-full mx-auto object-cover aspect-square" />
                  <div className="absolute -bottom-6 -left-6 bg-[#121a44]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl hidden sm:block">
                    <p className="text-3xl font-bold">inż. Arkadiusz Kowalski</p>
                    <p className="text-xs text-gray-400 uppercase tracking-widest"> 3 lata doświadczenia W projektowaniu stron i sklepów internetowych</p>
                  </div>
                </div>
              </div>
            </div> 
          </div>

          {/* SEKCJA 2: Formularz i Mapa */}
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            
            {/* Lewa kolumna: Formularz */}
            <div className="h-full">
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
                {isSubmitting ? "Wysyłanie..." : "Wyślij formularz"}
              </button>

              {status.message && (
                <div className={`text-center p-3 rounded-xl text-sm ${status.type === "success" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                  {status.message}
                </div>
              )}
            </div>
          </form>
            </div>

          
            <div className="h-full min-h-[400px] w-full bg-white/5 border border-white/10 rounded-3xl overflow-hidden relative group">
               
               <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
               <div className="relative w-full h-full rounded-3xl overflow-hidden z-10 bg-[#0a122b]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2528.559038004603!2d17.969800076111742!3d50.67244737135537!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x61ca81da23cfc423%3A0x7ed329be87a6bdda!2sarcadioss!5e0!3m2!1spl!2spl!4v1774564971470!5m2!1spl!2spl" 
                  className="w-full h-full border-0  invert opacity-90 mix-blend-lighten"
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Google"
                ></iframe>
              </div>
            </div> 

          </div>
        </div>
      </div>
    </>
  );
}