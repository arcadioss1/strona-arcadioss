import React, { useState,useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ja from "../assets/ja.webp";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
export default function Strony() {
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
      title: "Nowoczesne strony internetowe",
      desc: "Projektowanie stron www z wykorzystaniem najnowszych technologii. Tworzymy szybkie strony internetowe, które zachwycają designem i zatrzymują użytkowników na dłużej.",
      icon: "🚀"
    },
    {
      title: "Strony internetowe dla firm",
      desc: "Firmowa strona internetowa to Twoja wizytówka. Budujemy profesjonalne strony www, które budują zaufanie i konwertują ruch na realnych klientów B2B i B2C.",
      icon: "💼"
    },
    {
      title: "System zarządzania treścią (CMS)",
      desc: "Każdy projekt może posiadać moduł CMS. To intuicyjny system zarządzania treścią, który pozwala na samodzielne pisanie stron internetowych (bloga) i edycję tekstów.",
      icon: "⚙️"
    },
    {
      title: "Tworzenie i pozycjonowanie",
      desc: "Samo założenie strony internetowej to nie wszystko. Oferujemy tworzenie stron internetowych i pozycjonowanie, by Twoja strona w Google była zawsze wysoko.",
      icon: "📈"
    },
    {
      title: "Szybkie strony internetowe",
      desc: "Optymalizujemy kod i grafiki. Zbudowanie strony internetowej w technologii React sprawia, że wczytuje się ona błyskawicznie w porównaniu do klasycznej strony w WordPressie.",
      icon: "⚡"
    },
    {
      title: "Pełne wsparcie i realizacja",
      desc: "Od opracowania koncepcji, przez projektowanie witryn internetowych, aż po postawienie strony internetowej na serwerze i wdrożenie zabezpieczeń.",
      icon: "🛡️"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Projekt strony internetowej",
      desc: "Zaczynamy od analizy Twojej firmy. Tworzymy makiety i zarys UX/UI. Profesjonalne tworzenie stron internetowych wymaga solidnych fundamentów."
    },
    {
      step: "02",
      title: "Budowa stron www (Kodowanie)",
      desc: "Przechodzimy do produkcji stron internetowych. Programowanie stron www w oparciu o czysty kod, zapewniający pełną responsywność."
    },
    {
      step: "03",
      title: "Wdrożenie i systemy CMS",
      desc: "Instalujemy systemy zarządzania treścią CMS. Testujemy działanie formularzy i upewniamy się, że Twoja nowa strona firmowa jest bezbłędna."
    }
  ];

  const faqData = [
    {
      q: "Szukam firmy tworzącej strony internetowe. Dlaczego Wy?",
      a: "Jesteśmy twórcami stron internetowych z pasją. Zamiast korzystać z gotowych, powolnych szablonów, oferujemy projektowanie stron dostosowane do specyfiki Twojej branży. Nasze realizacje stron internetowych mówią same za siebie."
    },
    {
      q: "Czy oferujecie tworzenie sklepów internetowych?",
      a: "Tak, tworzymy strony i sklepy internetowe. Nasza oferta strony internetowej obejmuje zarówno proste wizytówki, rozbudowane portale, jak i platformy e-commerce gotowe do sprzedaży."
    },
    {
      q: "Chcę zlecić stworzenie strony internetowej. Jak wygląda wycena?",
      a: "Jeśli myślisz 'zlecę wykonanie strony internetowej', po prostu skontaktuj się z nami. Wykonanie strony www wyceniamy indywidualnie, biorąc pod uwagę to, czy potrzebujesz prostego landing page'a, czy zaawansowanego systemu CMS."
    },
    {
      q: "Czy po wykonaniu strony www będę widoczny w wyszukiwarce?",
      a: "Tak, tworzenie witryn internetowych od początku opieramy o zasady SEO. Twoja strona na Google będzie poprawnie indeksowana i przygotowana do dalszego pozycjonowania (tworzenie stron google)."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Tworzenie i Projektowanie Stron Internetowych | Strony WWW dla firm</title>
        <meta 
          name="description" 
          content="Profesjonalne tworzenie i projektowanie stron internetowych dla firm. Zbuduj z nami nowoczesną, szybką stronę www z systemem CMS. Sprawdź naszą ofertę!" 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/tworzenie-stron-www" />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth pt-24 pb-12">
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#3b82f6]/10 blur-[150px]" />
        </div>

        {/* --- HERO SECTION --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
              Firma Tworząca Strony
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              Profesjonalne <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">
                tworzenie stron internetowych
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Zajmujemy się kompleksową <b>budową stron www</b>. Projektowanie stron internetowych to nasza specjalność – od prostej wizytówki po zaawansowane <b>firmowe strony internetowe</b> i portale z systemem CMS. Stwórz stronę internetową, która pracuje na Twój sukces 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/kontakt" className="px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 text-center">
                Zlecę stworzenie strony
              </Link>
              <Link to="/portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-center">
                Zobacz nasze realizacje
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
            <h2 className="text-4xl font-bold mb-4">Dlaczego warto zlecić nam budowę strony www?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Nasze usługi tworzenia stron internetowych opieramy na jakości i wydajności. Zobacz, co zyskujesz, wybierając naszą ofertę.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div key={index} className="bg-white/[0.02] border border-white/10 p-8 rounded-[2rem] hover:bg-white/[0.05] transition-all group">
                <div className="text-4xl mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- PROCESS BLOCK --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 bg-black/20 rounded-[3rem] border border-white/5 my-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Jak wygląda wykonywanie stron internetowych?</h2>
            <p className="text-gray-400">Przejrzysty proces, od zapytania "zlecę zrobienie strony internetowej" aż po wdrożenie.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-[#5846df]/50 to-transparent" />
            
            {processSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-[#0a122b] border-4 border-[#5846df] flex items-center justify-center text-3xl font-extrabold mb-6 text-[#5846df] shadow-[0_0_30px_rgba(88,70,223,0.3)]">
                  {step.step}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- SEO RICH TEXT --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-12 border-t border-white/10 text-center">
           <h2 className="text-2xl font-bold mb-6">Firma - Strony Internetowe najwyższej jakości</h2>
           <p className="text-gray-400 leading-relaxed mb-4 text-sm md:text-base text-justify">
             Jeśli planujesz <b>zakładanie stron internetowych</b> dla swojego biznesu, znalazłeś odpowiedniego partnera. Jako <b>twórca stron internetowych</b> wiemy, że dzisiaj <b>proste tworzenie stron internetowych</b> w darmowych kreatorach to za mało, by przebić się w sieci. Oferujemy <b>opracowanie strony internetowej</b> od podstaw – czy interesuje Cię klasyczna <b>strona internetowa dla firmy</b>, portal <b>cms strony internetowej</b>, czy kompleksowe <b>tworzenie portali internetowych</b> i sklepów.
           </p>
           <p className="text-gray-400 leading-relaxed text-sm md:text-base text-justify">
             Nasza <b>firma tworząca strony internetowe</b> skupia się na rezultatach. <b>Robienie stron www</b> to dla nas nie tylko układanie grafiki, ale świadome <b>budowanie stron</b>, które konwertują. Czekamy na Twoje zlecenia na strony www! <b>Zaprojektowanie strony internetowej</b> nigdy nie było takie proste.
           </p>
        </section>

        {/* --- FAQ SECTION --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Budowa stron www - FAQ</h2>
            <p className="text-gray-400">Pytania dotyczące tworzenia i projektowania stron.</p>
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