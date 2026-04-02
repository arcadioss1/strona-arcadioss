import React, { useState,useCallback} from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import ja from "../assets/ja.webp";

export default function Sklepy() {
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

  const features = [
    {
      title: "CMS Sklep Internetowy",
      desc: "Wdrażamy intuicyjny sklep CMS, który pozwala na samodzielne dodawanie produktów, obsługę zamówień i zarządzanie magazynem bez wiedzy technicznej.",
      icon: "🛍️"
    },
    {
      title: "Sklep Internetowy Projekt",
      desc: "Projektowanie sklepów internetowych opieramy na badaniach UX/UI. Tworzymy design, który ułatwia zakupy i prowadzi klienta prosto do koszyka.",
      icon: "🎨"
    },
    {
      title: "Integracje i Płatności",
      desc: "Każdy nasz internetowy sklep posiada szybkie płatności (Przelewy24, PayU, BLIK) oraz integracje z kurierami (InPost, DPD) i systemami księgowymi.",
      icon: "💳"
    },
    {
      title: "Strona i Sklep Internetowy",
      desc: "Łączymy funkcje wizerunkowe z e-commerce. Strona ze sklepem internetowym to idealne rozwiązanie, by budować markę i sprzedawać w jednym miejscu.",
      icon: "🔗"
    },
    {
      title: "Mobilność i RWD",
      desc: "Twoje internetowe sklepy będą działać perfekcyjnie na smartfonach. Ponad 70% ruchu e-commerce to telefony – dbamy, by nic nie blokowało sprzedaży.",
      icon: "📱"
    },
    {
      title: "Zgodność z Prawem (Omnibus)",
      desc: "Profesjonalne sklepy internetowe muszą być zgodne z dyrektywą Omnibus, RODO i posiadać odpowiednie regulaminy. Zadbamy o techniczne aspekty prawne.",
      icon: "⚖️"
    }
  ];

  const faqData = [
    {
      q: "Sklep internetowy - strona, cena. Ile to kosztuje?",
      a: "Nasz sklep internetowy cennik zaczyna się od 5000 zł dla podstawowych platform e-commerce. Ostateczna sklep internetowy oferta zależy od ilości produktów, języków oraz wymaganych integracji zewnętrznych."
    },
    {
      q: "Jak wygląda sklep internetowy zakładanie krok po kroku?",
      a: "Budowanie sklepów internetowych zaczynamy od analizy Twojej branży i przygotowania makiety (sklep internetowy projekt). Następnie programujemy sklep cms, dodajemy produkty, testujemy płatności i wdrażamy na Twój serwer."
    },
    {
      q: "Co jest lepsze: dedykowana strona sklepu czy platforma SaaS?",
      a: "Tworzenie strony internetowej sklepu w systemie open-source (np. WooCommerce, PrestaShop) daje Ci pełną własność i brak prowizji od sprzedaży, w przeciwieństwie do abonamentowych rozwiązań SaaS. Twój sklep w internecie należy w 100% do Ciebie."
    },
    {
      q: "Czy obsługujecie już istniejące strony internetowe sklep?",
      a: "Tak, oferujemy nie tylko tworzenie sklepów internetowych od zera, ale również przenoszenie, modernizację i optymalizację już działających platform."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tworzenie i Projektowanie Sklepów Internetowych | Sklepy CMS</title>
        <meta 
          name="description" 
          content="Profesjonalne tworzenie sklepów internetowych. Nowoczesny sklep w internecie z panelem CMS, integracjami i płatnościami. Sprawdź naszą ofertę e-commerce!" 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/sklepy-internetowe" />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth pt-24 pb-12">
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[15%] left-[-15%] w-[50%] h-[50%] rounded-full bg-[#5846df]/10 blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#3b82f6]/10 blur-[120px]" />
        </div>

        {/* --- HERO SECTION --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center lg:text-left flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
              E-Commerce na najwyższym poziomie
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              Profesjonalne <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">
                sklepy internetowe
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Zwiększ swoje zyski, przenosząc sprzedaż do sieci. <b>Tworzenie sklepów internetowych</b> to proces, w którym łączymy nowoczesny design z zaawansowaną technologią sprzedaży. Zbudujemy dla Ciebie zyskowny <b>sklep w internecie</b>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/kontakt" className="px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 text-center">
                Kontakt
              </Link>
              <Link to="/cennik-stron-internetowych" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-center">
                Zobacz Cennik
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
            <h2 className="text-4xl font-bold mb-4">Projektowanie sklepów internetowych</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Zobacz, w co wyposażymy Twój nowy biznes online, aby maksymalnie ułatwić Ci zarządzanie i zwiększyć sprzedaż.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div key={index} className="bg-white/[0.02] border border-white/10 p-8 rounded-[2rem] hover:border-[#5846df]/50 transition-all group">
                <div className="text-4xl mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-[#5846df]/10 border border-[#5846df]/30 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO RICH TEXT --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-12 border-t border-white/10 text-center">
           <h2 className="text-2xl font-bold mb-6">Sklepy internetowe - Twoja przewaga na rynku</h2>
           <p className="text-gray-400 leading-relaxed mb-4 text-sm md:text-base text-justify">
             Rozpoczęcie sprzedaży online nigdy nie było tak proste. <b>Budowanie sklepów internetowych</b> to nasza specjalność. Niezależnie od tego, czy interesuje Cię prosta <b>strona internetowa sklep internetowy</b> dla małej manufaktury, czy rozbudowany portal e-commerce, stworzymy dla Ciebie rozwiązanie idealne. Każdy zrealizowany przez nas <b>internet sklep</b> jest od razu zoptymalizowany pod kątem SEO.
           </p>
           <p className="text-gray-400 leading-relaxed text-sm md:text-base text-justify">
             Proces taki jak <b>sklepy internetowe tworzenie</b> wymaga odpowiedniej strategii biznesowej. Nasza <b>sklep internetowy oferta</b> obejmuje kompleksowe wsparcie – od grafiki, przez dobór technologii, aż po wdrożenie. Wiemy, że <b>profesjonalne sklepy internetowe</b> to takie, które nie tylko dobrze wyglądają, ale przede wszystkim bezbłędnie działają. Zainwestuj w <b>tworzenie sklepow internetowych</b> i przenieś swój biznes na wyższy poziom.
           </p>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Budowa sklepów e-commerce - FAQ</h2>
            <p className="text-gray-400">Najważniejsze informacje o tworzeniu stron i sklepów internetowych.</p>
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