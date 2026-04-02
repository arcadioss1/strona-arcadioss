import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ja from "../assets/ja.webp";
import { PROJECTS } from "../data/projects.js"; 
import { REVIEWS } from "../data/reviews.js";
import { Helmet } from "react-helmet-async";
export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);


  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };



  const services = [
    {
      title: "Strony Internetowe",
      desc: "Tworzymy nowoczesne i szybkie wizytówki firmowe oparte na technologii React, zoptymalizowane pod kątem konwersji.",
      icon: "💻"
    },
    {
      title: "Sklepy Internetowe",
      desc: "Budujemy zaawansowane platformy e-commerce, które ułatwiają sprzedaż i automatyzują zarządzanie zamówieniami.",
      icon: "🛒"
    },
    {
      title: "Kampanie Reklamowe",
      desc: "Skuteczne kampanie w Google Ads i Social Media, które realnie zwiększają Twoją sprzedaż i zasięgi.",
      icon: "📈"
    },
    {
      title: "Fotografia",
      desc: "Profesjonalne sesje produktowe i biznesowe, które budują wiarygodność Twojej marki w sieci.",
      icon: "📸"
    },
    {
      title: "Projektowanie Graficzne",
      desc: "Identyfikacja wizualna, logotypy oraz materiały reklamowe, które wyróżnią Cię na tle konkurencji.",
      icon: "🎨"
    },
    {
      title: "Wizytówki Google",
      desc: "Optymalizacja wizytówek w Google Moja Firma, aby lokalni klienci zawsze trafiali pod Twój adres.",
      icon: "📍"
    }
  ];

  const faqData = [
    {
      q: "Ile trwa stworzenie strony internetowej?",
      a: "Standardowy czas realizacji prostej strony typu wizytówka to 7-14 dni. Bardziej rozbudowane serwisy lub sklepy e-commerce wymagają od 3 do 6 tygodni pracy."
    },
    {
      q: "Czy strona będzie poprawnie wyświetlać się na telefonach?",
      a: "Oczywiście. Wszystkie nasze projekty są w 100% responsywne (RWD), co oznacza, że dopasowują się do każdego ekranu – od smartfona po duży monitor 4K."
    },
    {
      q: "Czy pomagacie w pozycjonowaniu (SEO)?",
      a: "Tak, każda strona jest od początku budowana zgodnie z zasadami technicznymi SEO. Optymalizujemy kod, szybkość ładowania oraz strukturę nagłówków."
    },
    {
      q: "Czy po zakończeniu prac będę mógł sam edytować treść?",
      a: "Tak. Tworzymy strony w sposób intuicyjny, dzięki czemu samodzielna zmiana tekstu czy zdjęć nie będzie dla Ciebie problemem."
    },
    {
      q: "Ile kosztuje strona internetowa?",
      a: "Koszt strony internetowej zaczyna się od 2000zł, a sklepu internetowego od 3500 zł. Cena zależy od zakresu funkcjonalności oraz ilości podstron."
    },
    {
      q: "Ile kosztuje roczne utrzymanie strony internetowej?",
      a: "W pierwszym roku jest to bezpłatne, w kolejnych koszt wynosi około 300zł rocznie"
    },
    {
      q: "Czy po skończonym projekcie będę mieć wsparcie techniczne?",
      a: "Tak, oferujemy wsparcie techniczne po zakończeniu projektu w ramach naszej usługi utrzymania."
    }
  ];

  return (
    <>
    <Helmet>
        <title>Tworzenie stron i sklepów internetowych dla firm | Arcadioss.pl</title>
        <meta 
          name="description" 
          content="Projektujemy nowoczesne strony internetowe React i skuteczne sklepy e-commerce. Zwiększ swoją sprzedaż dzięki profesjonalnemu designowi i optymalizacji SEO." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/" />
        <link rel="preload" as="image" href={ja} />

        {/* Facebook / Open Graph (og:) */}
  
      </Helmet>
    <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
      </div>

      {/* --- HERO SECTION --- */}
      <section className="relative flex flex-col-reverse lg:flex-row items-center max-w-7xl mx-auto px-6 py-24 lg:py-32 gap-12 min-h-[80vh] lg:min-h-[70vh]">
        <div className="lg:w-1/2 text-center lg:text-left min-h-[400px] flex flex-col justify-center hero-left">
          <span className="inline-block px-4 py-1.5 mb-6 md:hidden text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
            Profesjonalne Strony Internetowe
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight leading-[1.1]">
            Projektujemy strony, które <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">sprzedają za Ciebie</span>
          </h1>
          <p className="text-lg lg:text-xl mb-10 text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Specjalizujemy się w <b>tworzeniu nowoczesnych stron internetowych </b>w technologii React. 
            Łączymy nowoczesny design z optymalizacją pod kątem wyszukiwarek (SEO), aby Twoja firma 
            zdominowała lokalny rynek i przyciągała klientów 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/kontakt" className=" hidden md:block px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 hover:-translate-y-1 text-center">
              Darmowa Konsultacja
     
            </Link>
                      <a
    href="tel:603959280"
    className="block md:hidden px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 hover:-translate-y-1 text-center"
  >
    
                    <span>Zadzwoń: 603 959 280</span>
  </a>
            <Link to="/portfolio" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all backdrop-blur-sm text-center">
              Zobacz Portfolio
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

      {/* --- OFERTA SECTION --- */}
      <section id="oferta" className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Moja Oferta</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Kompleksowe wsparcie Twojej firmy w internecie.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
  <div key={index} className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-8 rounded-[2rem] transition-all duration-500 group hover:-translate-y-2 min-h-[280px] flex flex-col items-center justify-center">
    <div className="absolute inset-0 bg-gradient-to-br from-[#5846df]/20 to-[#3b82f6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    {/* Dodajemy flex flex-col items-center text-center tutaj */}
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className="text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl">
        {service.icon}
      </div>
      
      <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
        {service.title}
      </h3>
      <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-200 transition-colors">
        {service.desc}
      </p>
    </div>
  </div>
))}
        </div>
      </section>

  
      {/* --- TESTIMONIALS --- */}
      <section className="relative py-24 bg-gradient-to-b from-transparent to-[#121a44]/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Co mówią klienci?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.slice(0, 3).map((opinia) => (
              <div key={opinia.id} className="bg-[#121a44]/50 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm relative transition-all hover:border-[#5846df]/50 group min-h-[280px]">
                <span className="text-5xl text-[#5846df] absolute top-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity">"</span>
                <div className="text-yellow-400 mb-4 flex gap-1">{'★'.repeat(opinia.rating)}</div>
                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                  {opinia.text.length > 150 ? `${opinia.text.substring(0, 150)}...` : opinia.text}
                </p>
                <div>
                  <p className="font-bold text-white">{opinia.name}</p>
                  <p className="text-sm text-[#8b7df0]">Zadowolony klient</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/opinie" className="text-gray-400 hover:text-white transition-colors underline underline-offset-8">
              Zobacz wszystkie opinie
            </Link>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="relative max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Często zadawane pytania</h2>
          <p className="text-gray-400">Masz wątpliwości? Tutaj znajdziesz odpowiedzi na najczęstsze pytania.</p>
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

   
    </div>
    </>
  );
}