import React, { useState,useCallback} from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export default function Cennik() {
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

  const pricingPlans = [
    {
      name: "Wizytówka Firmowa",
      price: "od 2000 zł",
      desc: "Tanie strony internetowe dla małych firm, idealne na start.",
      features: [
        "Indywidualny projekt graficzny",
        "Do 5 zakładek (np. O nas, Oferta, Kontakt)",
        "Pełna responsywność (RWD)",
        "Podstawowa optymalizacja SEO",
        "Formularz kontaktowy",
      ],
      highlight: false,
    },
    {
      name: "Profesjonalna Strona WWW",
      price: "od 3500 zł",
      desc: "Zaawansowana budowa strony internetowej dla rozwijającego się biznesu.",
      features: [
        "Wszystko z pakietu Wizytówka",
        "Nielimitowana liczba podstron",
        "Zaawansowane animacje i design",
        "System zarządzania treścią (CMS)",
        "Rozszerzona optymalizacja SEO",
        "Integracja z Google Analytics",
      ],
      highlight: true,
    },
    {
      name: "Sklep Internetowy (e-commerce)",
      price: "od 4000 zł",
      desc: "Strona internetowa ze sklepem, stworzona do generowania sprzedaży.",
      features: [
        "Wszystko z pakietu Profesjonalnego",
        "Moduł e-commerce (koszyk, płatności)",
        "Dodawanie produktów i kategorii",
        "Integracja z kurierami i InPost",
        "Szkolenie z obsługi sklepu",
        "Zgodność z dyrektywą Omnibus",
      ],
      highlight: false,
    },
  ];

  const faqData = [
    {
      q: "Jaka jest ostateczna cena wykonania strony internetowej?",
      a: "Cena za zrobienie strony internetowej zależy od jej zaawansowania. Proste, tanie strony internetowe to koszt od 2000 zł. Bardziej rozbudowane platformy i sklepy wyceniamy indywidualnie podczas darmowej konsultacji."
    },
    {
      q: "Co zawiera oferta na wykonanie strony internetowej?",
      a: "Nasza oferta tworzenia stron www obejmuje projekt graficzny, kodowanie, testy, wdrożenie na serwer oraz podstawową optymalizację pod wyszukiwarki (SEO)."
    },
    {
      q: "Czy cena założenia strony internetowej obejmuje domenę i hosting?",
      a: "Wycena zrobienia strony nie obejmuje kosztów domeny i hostingu, ale pomagamy w ich wyborze i konfiguracji. W pierwszym roku często można uzyskać te usługi w bardzo promocyjnych cenach."
    },
    {
      q: "Od czego zależy cena strony www ze sklepem?",
      a: "Cennik sklepów internetowych jest uzależniony od liczby produktów, wariantów, potrzebnych integracji (np. z systemami księgowymi) oraz zaawansowania metod płatności i wysyłki."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Cennik stron internetowych i sklepów WWW | Oferta 2024</title>
        <meta 
          name="description" 
          content="Sprawdź cennik tworzenia stron internetowych i sklepów e-commerce. Profesjonalne projektowanie stron www. Poznaj koszty i ofertę na wykonanie strony." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/cennik" />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth pt-24">
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[10%] left-[50%] w-[50%] h-[50%] rounded-full bg-[#5846df]/10 blur-[120px] -translate-x-1/2" />
        </div>

        {/* --- HEADER SECTION --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
            Przejrzysta wycena
          </span>
          <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            Tworzenie stron internetowych <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Cennik</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Zastanawiasz się, <b>ile kosztuje strona internetowa dla firmy</b>? Poniżej znajdziesz naszą ofertę na projektowanie i budowę nowoczesnych witryn. Wybierz pakiet idealny dla Twojego biznesu.
          </p>
        </section>

        {/* --- PRICING CARDS --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`relative overflow-hidden bg-white/[0.03] border rounded-[2rem] p-8 flex flex-col transition-all duration-500 hover:-translate-y-2 ${
                  plan.highlight 
                    ? "border-[#5846df] shadow-[0_0_40px_-10px_rgba(88,70,223,0.4)] lg:scale-105 bg-white/[0.05]" 
                    : "border-white/10"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6]" />
                )}
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.desc}</p>
                <div className="text-4xl font-extrabold mb-8 text-white">
                  {plan.price}
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-300">
                      <svg className="w-5 h-5 text-[#3b82f6] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/kontakt" 
                  className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                    plan.highlight 
                      ? "bg-[#5846df] hover:bg-[#452ecf] text-white shadow-lg shadow-[#5846df]/30" 
                      : "bg-white/5 hover:bg-white/10 border border-white/10 text-white"
                  }`}
                >
                  Wybierz ten pakiet
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO TEXT SECTION (Invisible formatting but visible to crawlers & users) --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-16 border-t border-white/10">
          <h2 className="text-3xl font-bold mb-6">Indywidualna oferta na stronę internetową</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Powyższy <b>cennik stron www</b> ma charakter poglądowy. Każdy <b>projekt strony internetowej</b> wyceniamy indywidualnie, ponieważ każda firma ma inne potrzeby. Niezależnie od tego, czy interesują Cię <b>tanie strony internetowe</b> w formie prostej wizytówki, czy zaawansowane <b>tworzenie stron www</b> z dedykowanymi integracjami – dopasujemy budżet do Twoich oczekiwań.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Całkowita <b>cena wykonania strony internetowej</b> zależy od specyfikacji technicznej. Zgłoś się do nas, a przygotujemy dla Ciebie bezpłatną, niezobowiązującą wycenę.
          </p>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Wycena strony - FAQ</h2>
            <p className="text-gray-400">Najczęstsze pytania o koszty i budowę strony internetowej.</p>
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