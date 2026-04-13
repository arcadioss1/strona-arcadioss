import React, { useState, useCallback } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import ja from "../assets/ja.webp";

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
        setStatus({ type: "success", message: "Wiadomość wysłana! Przekierowuję do kalendarza..." });
        e.target.reset();
        window.open("https://calendly.com/arkadiuszkowalski01/30min", "_blank");
      } else {
        setStatus({ type: "error", message: result.message || "Wystąpił błąd przy wysyłaniu." });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Błąd połączenia z serwerem. Spróbuj ponownie później." });
    } finally {
      setIsSubmitting(false);
    }
  }, [executeRecaptcha]);

  return (
    <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 font-sans">
      
      {/* 1. HERO SECTION - BUDOWANIE AUTORYTETU I ROZPOZNAWALNOŚCI */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#5846df]/10 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
          <div className="flex-1">
            <span className="text-[#8b7df0] font-bold uppercase tracking-[0.2em] text-sm mb-6 block">
              Dla lokalnych firm usługowych i handlowych
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] mb-6">
              Prowadzisz świetny biznes, ale klienci idą do <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#f9cb28]">gorszej konkurencji?</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
              W branży usługowej polecenia to za mało. Pomagam firmom zdominować rynek lokalny poprzez ultra-szybkie strony internetowe i precyzyjne kampanie reklamowe.
            </p>
            <a href="#audyt" className="inline-block bg-[#5846df] hover:bg-[#452ecf] text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-[#5846df]/20">
              Odbierz darmowy plan działania
            </a>
          </div>
          
          <div className="flex-1 w-full max-w-md lg:max-w-none relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#5846df] to-transparent rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
            <img 
              src={ja} 
              alt="Ekspert ds. sprzedaży i technologii webowych" 
              className="relative w-full aspect-[4/5] object-cover rounded-3xl border border-white/10 shadow-2xl z-10"
            />
          </div>
        </div>
      </section>

      {/* 2. CO MNIE WYRÓŻNIA - KONTRAST WOBEC 95% RYNKU */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Dlaczego 95% "agencji" przepala Twój budżet?</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Większość wykonawców instaluje darmowy szablon WordPress, wrzuca sztuczne zdjęcia ze stocka i zostawia Cię samego sobie. Moje podejście jest zupełnie inne.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                t: "Szybkość: React zamiast WordPressa",
                d: "95% stron to wolny i podatny na wirusy WordPress. Ja koduję w technologii React (używa jej m.in. Facebook i Netflix). Efekt? Twoja strona ładuje się błyskawicznie, a klienci i Google to uwielbiają.",
                icon: "⚛️"
              },
              {
                t: "Autentyczność: Profesjonalne Zdjęcia",
                d: "Klienci nienawidzą sztucznych, amerykańskich uśmiechów ze stocka. Przyjeżdżam z profesjonalnym sprzętem fotograficznym i pokazuję Twój prawdziwy, godny zaufania biznes.",
                icon: "📸"
              },
              {
                t: "Ruch: Google & Facebook Ads",
                d: "Nawet najlepsza strona to tylko wizytówka, dopóki ktoś na nią nie wejdzie. Konfiguruję i prowadzę rentowne kampanie reklamowe, które od pierwszego dnia napędzają kalendarz.",
                icon: "🎯"
              },
              {
                t: "Bezpieczeństwo: Pełne Wsparcie",
                d: "Uruchomienie strony to początek, a nie koniec. Zapewniam pełną opiekę techniczną, aktualizacje i gwarancję niezawodności przez cały okres współpracy. Nie zostajesz sam.",
                icon: "🛡️"
              },
              {
                t: "Wiedza: Szkolenie z obsługi",
                d: "Nie musisz być informatykiem. Po oddaniu projektu przeprowadzam z Tobą dedykowane szkolenie, abyś wiedział, jak maksymalnie wykorzystać potencjał swojej nowej maszyny do sprzedaży.",
                icon: "🎓"
              },
              {
                t: "Konwersja: Psychologia sprzedaży",
                d: "Projektuję interfejs (UX) tak, aby przeprowadzić klienta za rękę od pierwszego kliknięcia, aż po wykonanie połączenia lub wypełnienie formularza kontaktowego.",
                icon: "🧠"
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/5 hover:border-[#5846df]/50 hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-bold mb-3">{feature.t}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROCES ZAKUPOWY - ZDJĘCIE OPORU (Jak to działa?) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Jak wygląda nasza współpraca?</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Proces jest prosty i transparentny. Ty zajmujesz się swoim biznesem, ja zajmuję się dostarczaniem Ci klientów.
          </p>
          <div className="h-1 w-24 bg-[#5846df] mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Linia łącząca na desktopie */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {[
              { step: "01", title: "Darmowy Audyt", desc: "Zostawiasz kontakt. Dzwonię, analizujemy Twoją sytuację i sprawdzamy, gdzie uciekają Twoje pieniądze." },
              { step: "02", title: "Strategia & Sesja", desc: "Przygotowuję makiety, planuję lejek i przyjeżdżam do Ciebie na profesjonalną sesję zdjęciową." },
              { step: "03", title: "Kodowanie (React)", desc: "Buduję błyskawiczną stronę internetową, zoptymalizowaną pod Google (SEO) i urządzenia mobilne." },
              { step: "04", title: "Ruch & Szkolenie", desc: "Uruchamiamy kampanie Ads. Przeprowadzam dla Ciebie szkolenie z obsługi i czuwam nad systemem 24/7." }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#0a122b] p-6 rounded-2xl border border-white/10 relative group hover:-translate-y-2 transition-transform">
                <div className="w-12 h-12 bg-[#5846df] rounded-full flex items-center justify-center font-bold text-lg mb-6 shadow-[0_0_20px_rgba(88,70,223,0.4)]">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FORMULARZ CTA */}
      <section id="audyt" className="py-24 bg-gradient-to-b from-transparent to-black/50 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Gotowy wyprzedzić konkurencję?</h2>
            <p className="text-gray-400 text-lg">
              Wypełnij formularz i wybierz termin niezobowiązującej, 15-minutowej rozmowy. Przeanalizuję Twój biznes i pokażę Ci darmowy plan działania.
            </p>
          </div>

          <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm relative shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Imię</label>
                    <input name="name" type="text" required placeholder="Jan" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#5846df] outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Nazwisko</label>
                    <input name="surname" type="text" required placeholder="Kowalski" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#5846df] outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Firmowy Email</label>
                  <input name="email" type="email" required placeholder="jan@twojafirma.pl" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#5846df] outline-none transition-colors" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500 ml-1">Numer telefonu</label>
                  <input name="phone" type="tel" required placeholder="+48 000 000 000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#5846df] outline-none transition-colors" />
                </div>
              </div>

              <div className="space-y-4 mt-8 pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#5846df] hover:bg-[#452ecf] disabled:bg-gray-600 text-white font-bold py-5 rounded-xl transition-all shadow-lg shadow-[#5846df]/20 flex flex-col items-center justify-center gap-1 group"
                >
                  <span className="text-lg">{isSubmitting ? "Przetwarzanie..." : "Odbierz darmowy plan działania"}</span>
                  {!isSubmitting && <span className="text-xs font-normal text-white/70 group-hover:text-white/90">Wybierzesz termin w następnym kroku</span>}
                </button>

                {status.message && (
                  <div className={`text-center p-4 rounded-xl text-sm font-medium ${status.type === "success" ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}>
                    {status.message}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}