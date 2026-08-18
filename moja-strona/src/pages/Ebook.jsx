import React, { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import mockupImage from "../assets/ebook/okladka.png";
import ebookPdf from "../assets/ebook/HVCO.pdf";

export default function Ebook() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const { name, email } = formData;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Walidacja imienia i maila
      if (name.trim().length < 2) {
        setStatus({ type: "error", message: "Proszę podać swoje imię." });
        return;
      }
      if (!emailRegex.test(email.trim())) {
        setStatus({ type: "error", message: "Wpisz poprawny adres e-mail." });
        return;
      }

      setIsProcessing(true);
      setStatus({ type: "success", message: "Przygotowujemy pobieranie..." });
      
      // Wysyłka danych do skryptu PHP w tle
      try {
        await fetch("https://www.arcadioss.pl/ebook-lead.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim()
          }),
        });
        // Nie blokujemy działania sprawdzaniem błędów serwera.
      } catch (error) {
        console.error("Błąd połączenia ze skryptem:", error);
      }

      // 1. Natychmiastowe pobranie ebooka HVCO.pdf
      const link = document.createElement("a");
      link.href = ebookPdf;
      link.download = "HVCO_Dominacja_Stron.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 2. Wysłanie informacji o konwersji do GTM
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "pobranie_ebooka_hvco" });

      // 3. Aktualizacja widoku po sukcesie (brak przekierowania)
      setIsProcessing(false);
      setFormData({ name: "", email: "" }); // Opcjonalne wyczyszczenie formularza
      setStatus({ 
        type: "success", 
        message: "Ebook został pobrany! Sprawdź swój folder Pobrane." 
      });
    },
    [formData] // Usunięto navigate z tablicy zależności
  );

  return (
    <>
      <Helmet>
        <title>5 Sekretów Dominujących Stron - Odbierz Darmowy Ebook | Arcadioss</title>
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white py-12 md:py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
          
          {/* RZĄD 1: NAGŁÓWEK NA CAŁĄ SZEROKOŚĆ */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight shadow-text">
              5 sekretów <span className="text-[#5846df]">dominujących</span> stron internetowych.
            </h1>
            <h3 className="mt-4 text-3xl md:text-4xl font-bold text-[#84a5ff] tracking-tight">
              #3 Cię zaskoczy.
            </h3>
          </div>

          {/* RZĄD 2: DWIE KOLUMNY */}
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-start">
            
            {/* LEWA KOLUMNA: BULLET POINTY + FORMULARZ */}
            <div className="order-2 lg:order-1 space-y-10 bg-white/5 p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl shadow-black/20">
              
              <div className="space-y-6">
                <p className="text-xl text-gray-300 leading-relaxed font-medium">
                  Dowiedz czym się różnią najlepsze strony internetowe od przeciętnych i jak możesz zacząć dominować w internecie w 5 prostych krokach.
                </p>
                <div className="space-y-5">
                  {[
                    "Czym się różnią najlepsze strony internetowych od przeciętnych?",
                    "Jak zdobyć ruch na stronie internetowej?",
                    "Sekrety przewagi na mapach Google",
                    "Jak pisać treści na stronę internetową?"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="flex-shrink-0 size-7 flex items-center justify-center rounded-full bg-[#5846df]/20 text-[#84a5ff] text-xl font-bold">✓</span>
                      <p className="text-lg text-gray-200">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Formularz Imię + Email */}
              <div className="space-y-6 border-t border-white/10 pt-8">
                <p className="text-gray-400">Podaj swoje imię i adres e-mail, aby natychmiast pobrać <strong className="text-white">darmowego ebooka</strong> i odkryć sekrety najlepszych stron internetowych.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Twoje imię"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-2xl border border-white/10 bg-[#081126] px-5 py-4 text-white outline-none transition focus:border-[#5846df] text-lg"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="kontakt@twojafirma.pl"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-2xl border border-white/10 bg-[#081126] px-5 py-4 text-white outline-none transition focus:border-[#5846df] text-lg"
                  />
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-[#5846df] py-5 rounded-full font-extrabold text-xl hover:bg-[#4738b5] transition-all transform active:scale-[0.97] shadow-lg shadow-[#5846df]/30 disabled:bg-[#3b3f87]"
                  >
                    {isProcessing ? "Przygotowuję pobieranie..." : "Chcę Odkryć Te Sekrety"}
                  </button>

                  {/* Komunikat o statusie (błąd lub sukces) */}
                  {status.message && (
                    <div className={`mt-4 rounded-2xl px-4 py-3 text-sm text-center font-semibold border ${
                      status.type === "error" 
                        ? "bg-red-500/20 text-red-400 border-red-500/50" 
                        : "bg-green-500/20 text-green-400 border-green-500/50"
                    }`}>
                      {status.message}
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* PRAWA KOLUMNA: MONUMENTALNY MOCKUP */}
            <div className="order-1 lg:order-2 lg:sticky lg:top-12 self-start transform transition-all duration-700 hover:scale-[1.03]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5846df]/40 to-[#3b82f6]/40 blur-[100px] opacity-40 animate-pulse-slow" />
              <img
                src={mockupImage}
                alt="Wielki, szczegółowy mockup okładki ebooka HVCO"
                className="relative w-full h-auto object-contain drop-shadow-[0_35px_60px_rgba(88,70,223,0.4)]"
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}