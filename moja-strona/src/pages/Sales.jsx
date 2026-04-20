import React, { useState, useCallback, useEffect } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Helmet } from "react-helmet-async";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import stylów Swipera
import "swiper/css";
import "swiper/css/pagination";

// Import zasobów
import ja from "../assets/ja.webp";
import { REVIEWS } from "../data/reviews.js"; 

// Import obrazów certyfikatów
import certJavascript from "../assets/certyfikaty/javascript.png";
import certKursWordpress from "../assets/certyfikaty/kurswordpress.jpg";
import certProjektowanie from "../assets/certyfikaty/projektowaniestroninternetowych.jpg";
import certSEO from "../assets/certyfikaty/SEO.jpg";
import certWizytowki from "../assets/certyfikaty/wizytowki-google.jpg";
import certWordpress from "../assets/certyfikaty/Wordpress.jpg";

const CERT_IMAGES = [
  { id: 1, src: certJavascript, alt: "Certyfikat JavaScript" },
  { id: 4, src: certSEO, alt: "Certyfikat SEO" },
  { id: 5, src: certWizytowki, alt: "Certyfikat Wizytówki Google" },
  { id: 3, src: certProjektowanie, alt: "Certyfikat Projektowanie stron" },
  { id: 2, src: certKursWordpress, alt: "Certyfikat Kurs Wordpress" },
  { id: 6, src: certWordpress, alt: "Certyfikat Wordpress" },
];

export default function Sales() {
  // Stan dla formularza
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Stan dla certyfikatów (Lightbox)
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

  // Zamknij lightbox przy naciśnięciu Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setLightboxOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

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
    <>
      <Helmet>
        <title>Zdobądź nowych klientów z Google | Arcadioss</title>
        <meta 
          name="description" 
          content="Zbuduję dla Twojej firmy kompletny system pozyskiwania klientów. Ultra-szybka strona w React, profesjonalne zdjęcia i skuteczne reklamy Google Ads." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/sales" />
        <link rel="preload" as="image" href={ja} />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth">
        
        {/* Background Decor */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
          <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
        </div>

        {/* Globalne style dla kropek Swipera i Lightboxa */}
        <style dangerouslySetInnerHTML={{ __html: `
          .swiper-pagination-bullet {
            background: rgba(255, 255, 255, 0.2) !important;
            opacity: 1 !important;
          }
          .swiper-pagination-bullet-active {
            background: #5846df !important;
            width: 28px !important;
            border-radius: 4px !important;
            transition: all 0.3s ease !important;
          }
          .cert-lightbox-backdrop { position: fixed; inset:0; background: rgba(10, 18, 43, 0.9); backdrop-filter: blur(8px); display:flex; align-items:center; justify-content:center; z-index:1000; }
          .cert-lightbox-img { max-width:90%; max-height:90vh; border-radius:16px; box-shadow:0 25px 50px -12px rgba(0,0,0,0.7); border: 1px solid rgba(255,255,255,0.1); }
        `}} />

        {/* --- 1. HERO SECTION --- */}
        <section className="relative z-10 flex flex-col-reverse lg:flex-row items-center max-w-7xl mx-auto px-6 py-24 lg:py-32 gap-12 min-h-[80vh] lg:min-h-[70vh]">
          <div className="lg:w-1/2 text-center lg:text-left min-h-[400px] flex flex-col justify-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30 w-fit mx-auto lg:mx-0">
              Dla lokalnych firm usługowych
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              Zbuduję system, który wygryzie Twoją konkurencję z <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Google</span>
            </h1>
            <p className="text-lg lg:text-xl mb-10 text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Nie potrzebujesz kolejnej "ładnej strony", która nie sprzedaje. Łączę <b>ultra-szybką technologię React</b>, profesjonalną sesję zdjęciową i precyzyjne kampanie Ads w jedną maszynę do pozyskiwania klientów.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#audyt" className="px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 hover:-translate-y-1 text-center">
                Sprawdź, ile klientów tracisz
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative group w-full max-w-md lg:max-w-none mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-2xl blur opacity-25"></div>
            <div className="relative aspect-square">
              <img 
                src={ja} 
                alt="Ekspert ds. technologii webowych i reklam" 
                className="rounded-2xl shadow-2xl w-full h-full mx-auto object-cover border border-white/10" 
              />
              <div className="absolute -bottom-6 -left-6 bg-[#121a44]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl hidden sm:block z-20">
                <p className="text-3xl font-bold">Certyfikowany</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Ekspert Web & SEO</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- 2. IDENTYFIKACJA BÓLU --- */}
        <section className="relative z-10 py-24 bg-gradient-to-b from-transparent to-[#121a44]/20 border-y border-white/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 tracking-tight">Dlaczego przepalasz budżet na pusty ruch?</h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              Prawdopodobnie wydałeś już setki lub tysiące złotych na reklamy, z których nie miałeś żadnego zlecenia. 
              Wynik? Twój wymarzony klient klika, czeka 5 sekund aż załaduje się darmowy szablon z WordPressa, widzi sztuczne amerykańskie uśmiechy, frustruje się i... wychodzi do konkurencji. 
              <strong className="text-white block mt-6 text-2xl font-medium">Twoja strona to Twój najlepszy handlowiec. Jeśli kuleje – tracisz pieniądze każdego dnia.</strong>
            </p>
          </div>
        </section>

        {/* --- 3. PRZED I PO (Kluczowa sekcja transformacji) --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Koniec z chaosem. Czas na stabilność.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Zobacz, jak zmieni się Twoja codzienność, gdy przestaniesz polegać na fuksie, a zaczniesz na systemie.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Karta: PRZED (Ból) */}
            <div className="bg-red-500/5 border border-red-500/20 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-800" />
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-4">
                <span className="w-12 h-12 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center text-2xl">✖</span>
                Twoja obecna sytuacja
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="text-red-500 text-xl mt-1">✕</span>
                  <p className="text-gray-300 leading-relaxed"><b>Przepalony budżet Ads:</b> Wydajesz pieniądze na reklamy, ludzie klikają, ale znikają z powolnej i zacinającej się strony na WordPressie.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-500 text-xl mt-1">✕</span>
                  <p className="text-gray-300 leading-relaxed"><b>Brak zaufania (Stock):</b> Twoi klienci widzą sztuczne zdjęcia uśmiechniętych modeli. Nie czują, że po drugiej stronie jest prawdziwa, rzetelna firma.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-500 text-xl mt-1">✕</span>
                  <p className="text-gray-300 leading-relaxed"><b>Jesteś z tym sam:</b> Poprzedni "twórca" zrobił stronę i zniknął. Boisz się cokolwiek zaktualizować, żeby wirus nie zniszczył witryny.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-500 text-xl mt-1">✕</span>
                  <p className="text-gray-300 leading-relaxed"><b>Chaos z zapytaniami:</b> Liczysz tylko na polecenia. Jeśli telefon nie dzwoni, nie masz pojęcia, skąd wziąć zlecenia na następny miesiąc.</p>
                </li>
              </ul>
            </div>

            {/* Karta: PO (Rozwiązanie / Arcadioss) */}
            <div className="bg-gradient-to-b from-[#5846df]/10 to-[#3b82f6]/5 border border-[#5846df]/30 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden shadow-[0_0_40px_rgba(88,70,223,0.15)] transform md:-translate-y-4">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6]" />
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-4">
                <span className="w-12 h-12 bg-[#5846df]/20 text-[#8b7df0] rounded-full flex items-center justify-center text-2xl">✔</span>
                Z Systemem Arcadioss
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="text-[#3b82f6] text-xl mt-1">✓</span>
                  <p className="text-gray-300 leading-relaxed"><b>Szybkość React i tańsze reklamy:</b> Otrzymujesz stronę w technologii React (jak Netflix). Ładuje się natychmiast, co drastycznie obniża koszty w Google Ads.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#3b82f6] text-xl mt-1">✓</span>
                  <p className="text-gray-300 leading-relaxed"><b>Pełna autentyczność:</b> Jako fotograf przyjeżdżam do Twojej firmy na sesję. Pokazujemy Ciebie i Twój zespół. Budujemy zaufanie na pierwszym wrażeniu.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#3b82f6] text-xl mt-1">✓</span>
                  <p className="text-gray-300 leading-relaxed"><b>Wsparcie i Bezpieczeństwo:</b> Nie zostawiam Cię. Konfiguruję wizytówkę Google, ustawiam kampanie Ads, a potem dbam o bezpieczeństwo strony. Masz stałego partnera IT.</p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#3b82f6] text-xl mt-1">✓</span>
                  <p className="text-gray-300 leading-relaxed"><b>Stabilny strumień klientów:</b> Odzyskujesz kontrolę. Masz maszynkę, która dzień i noc zbiera dla Ciebie lokalne zapytania od zdecydowanych klientów.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- 4. PAKIET ALL-IN-ONE (Usługi szczegółowo) --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 pt-0">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Jeden ekspert. Kompletny system.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Wszystko, czego potrzebujesz do wzrostu, załatwiasz z jedną osobą.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Bolid Formuły 1: React",
                desc: "Koniec z dziurawym WordPressem. Ja koduję Twój system w React. Szybsza strona to wyższy współczynnik konwersji i niższe stawki za kliknięcie w reklamach.",
                icon: "⚡"
              },
              {
                title: "Autentyczność: Sesja Foto",
                desc: "Ludzie kupują od ludzi. Przyjeżdżam z profesjonalnym sprzętem. Pokażemy, że jesteś ekspertem w swojej dziedzinie, ucinając dystans na linii firma-klient.",
                icon: "📸"
              },
              {
                title: "Dominacja: Wizytówka Google",
                desc: "Optymalizuję Twoją wizytówkę Google Maps i układam fundamenty SEO, abyś przechwytywał klientów szukających usług dokładnie w Twojej okolicy.",
                icon: "📍"
              },
              {
                title: "Paliwo: Google Ads",
                desc: "Zdejmuję Ci z głowy temat marketingu. Uruchamiam i na bieżąco optymalizuję kampanie reklamowe, zapewniając stały dopływ zapytań telefonicznych i mailowych.",
                icon: "🎯"
              }
            ].map((service, index) => (
              <div key={index} className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-10 rounded-[2rem] transition-all duration-500 group hover:-translate-y-2 min-h-[280px] flex flex-col items-center text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#5846df]/20 to-[#3b82f6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="text-5xl mb-6 w-20 h-20 flex items-center justify-center rounded-2xl bg-[#5846df]/10 border border-[#5846df]/20 group-hover:bg-[#5846df]/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 5. EXPERTISE & CERTIFICATES --- */}
        <section className="relative z-10 py-24 bg-[#0a122b] overflow-hidden border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-[#5846df] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                Zabezpiecz swoją inwestycję
              </span>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-6">
                Wiedza poparta <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">certyfikatami</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                W marketingu i kodowaniu nie ma miejsca na zgadywanie. Moje metody opierają się na twardych danych i udokumentowanej wiedzy z zakresu programowania, SEO oraz ekosystemu Google.
              </p>
            </div>

            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-16"
            >
              {CERT_IMAGES.map((img) => (
                <SwiperSlide key={img.id}>
                  <div
                    onClick={() => { setActiveImage(img); setLightboxOpen(true); }}
                    className="h-full bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden flex items-center justify-center group hover:border-[#5846df]/50 transition-all duration-500 cursor-pointer shadow-lg"
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-64 lg:h-80 object-contain p-6 bg-[#0a122b]" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Lightbox do certyfikatów */}
          {lightboxOpen && activeImage && (
            <div className="cert-lightbox-backdrop" onClick={() => setLightboxOpen(false)}>
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
                aria-label="Zamknij"
                className="absolute top-6 right-6 z-[1010] bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img src={activeImage.src} alt={activeImage.alt} className="cert-lightbox-img" onClick={(e) => e.stopPropagation()} />
            </div>
          )}
        </section>

        {/* --- 6. TESTIMONIALS --- */}
        <section className="relative z-10 py-24 bg-gradient-to-b from-[#121a44]/20 to-[#121a44]/50 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Wyniki, nie puste obietnice</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">Zobacz, co mówią przedsiębiorcy, którzy zaufali temu systemowi.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {REVIEWS.slice(0, 3).map((opinia) => (
                <div key={opinia.id} className="bg-[#121a44]/50 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm relative transition-all hover:border-[#5846df]/50 group min-h-[280px] flex flex-col justify-between">
                  <div>
                    <span className="text-5xl text-[#5846df] absolute top-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity">"</span>
                    <div className="text-yellow-400 mb-4 flex gap-1 text-lg">{'★'.repeat(opinia.rating)}</div>
                    <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                      {opinia.text}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">{opinia.name}</p>
                    <p className="text-sm text-[#8b7df0]">Zadowolony klient</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 7. JAK TO DZIAŁA? --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Twój biznes, moja odpowiedzialność</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
              Cały proces bierzemy na siebie. Nie musisz być informatykiem ani pisać tekstów. Wystarczą 3 proste kroki.
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-[#5846df] to-[#3b82f6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Niezobowiązująca rozmowa", desc: "Zostawiasz kontakt. Analizujemy Twój rynek lokalny i sprawdzamy, gdzie konkurencja zgarnia Twoje pieniądze." },
              { step: "02", title: "Fotografia i Kodowanie", desc: "Robimy zdjęcia w Twojej firmie. Następnie koduję Twoją nową, ultra-szybką platformę w technologii React." },
              { step: "03", title: "Start i przypływ zapytań", desc: "Uruchamiamy stronę, wizytówkę i reklamy Google Ads. Otrzymujesz gotowy system, szkolenie i moje stałe wsparcie." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/[0.02] p-8 rounded-[2rem] border border-white/10 relative group hover:-translate-y-2 transition-transform shadow-xl">
                <div className="w-14 h-14 bg-gradient-to-br from-[#5846df] to-[#3b82f6] rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-[#5846df]/30 text-white">
                  {item.step}
                </div>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- 8. FORMULARZ CTA --- */}
        <section id="audyt" className="relative z-10 py-24 bg-[#0a122b] border-t border-white/5">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Gotowy wyprzedzić konkurencję?</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Wypełnij krótki formularz. Na kolejnej stronie wybierzesz termin naszej darmowej rozmowy, podczas której omówimy plan ratunkowy dla Twojej firmy.
              </p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-sm relative shadow-2xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-[2.5rem] blur opacity-10 pointer-events-none"></div>
              
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 ml-1">Imię</label>
                      <input name="name" type="text" required placeholder="Jan" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-[#5846df] focus:bg-white/10 outline-none transition-all placeholder:text-gray-600" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-gray-400 ml-1">Nazwisko</label>
                      <input name="surname" type="text" required placeholder="Kowalski" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-[#5846df] focus:bg-white/10 outline-none transition-all placeholder:text-gray-600" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 ml-1">Firmowy Email</label>
                    <input name="email" type="email" required placeholder="jan@twojafirma.pl" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-[#5846df] focus:bg-white/10 outline-none transition-all placeholder:text-gray-600" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400 ml-1">Numer telefonu</label>
                    <input name="phone" type="tel" required placeholder="+48 000 000 000" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-[#5846df] focus:bg-white/10 outline-none transition-all placeholder:text-gray-600" />
                  </div>
                </div>

                <div className="space-y-4 mt-8 pt-4">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-[#5846df] hover:bg-[#452ecf] disabled:bg-gray-600 text-white font-bold py-5 rounded-xl transition-all shadow-lg shadow-[#5846df]/30 flex flex-col items-center justify-center gap-1 group hover:-translate-y-1"
                  >
                    <span className="text-lg">{isSubmitting ? "Przetwarzanie..." : "Zakończ chaos – Zarezerwuj rozmowę"}</span>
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
    </>
  );
}