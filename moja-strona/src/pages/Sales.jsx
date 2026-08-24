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
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [openFaq, setOpenFaq] = useState(null); // Stan dla FAQ

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setLightboxOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!executeRecaptcha) {
      setStatus({ type: "error", message: "ReCaptcha nie jest gotowa." });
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

        if (typeof window !== "undefined") {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "form_submission_success"
          });
        }

        window.open("https://calendly.com/arkadiuszkowalski01/30min", "_blank");
      } else {
        setStatus({ type: "error", message: result.message || "Wystąpił błąd przy wysyłaniu." });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Błąd połączenia. Spróbuj ponownie później." });
    } finally {
      setIsSubmitting(false);
    }
  }, [executeRecaptcha]);

  return (
    <>
      <Helmet>
        <title>Zdominuj Lokalny Rynek B2B | Arcadioss</title>
        <meta name="description" content="Przestań tracić klientów na rzecz konkurencji. Wdrażam kompletne systemy sprzedaży dla firm z woj. Dolnośląskiego, Opolskiego i Śląskiego." />
        <link rel="canonical" href="https://www.arcadioss.pl/sales" />
        <link rel="preload" as="image" href={ja} />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 scroll-smooth">
        
        {/* Dekor tła */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
          <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          .swiper-pagination-bullet { background: rgba(255, 255, 255, 0.2) !important; opacity: 1 !important; }
          .swiper-pagination-bullet-active { background: #5846df !important; width: 28px !important; border-radius: 4px !important; transition: all 0.3s ease !important; }
          .cert-lightbox-backdrop { position: fixed; inset:0; background: rgba(10, 18, 43, 0.9); backdrop-filter: blur(8px); display:flex; align-items:center; justify-content:center; z-index:1000; }
          .cert-lightbox-img { max-width:90%; max-height:90vh; border-radius:16px; box-shadow:0 25px 50px -12px rgba(0,0,0,0.7); border: 1px solid rgba(255,255,255,0.1); }
        `}} />

        {/* --- 1. S (SYTUACJA) - HERO SECTION --- */}
        <section className="relative z-10 flex flex-col-reverse lg:flex-row items-center max-w-7xl mx-auto px-6 py-24 lg:py-32 gap-12 min-h-[80vh] lg:min-h-[70vh]">
          <div className="lg:w-1/2 text-center lg:text-left min-h-[400px] flex flex-col justify-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30 w-fit mx-auto lg:mx-0">
              Dolnośląskie • Opolskie • Śląskie
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight leading-[1.1]">
              Twój biznes stoi w miejscu, podczas gdy konkurencja <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">zgarnia Twoich klientów?</span>
            </h1>
            <p className="text-lg lg:text-xl mb-10 text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Dla firm usługowych polecenia to za mało. Tworzę nowoczesne strony internetowe w  <b>technologii React (szybkość)</b> wraz <b>profesjonalną </b> sesją fotograficzną. Stworzę dla Ciebie kompletny system pozyskiwania klientów w internecie

            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#audyt" className="px-8 py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 hover:-translate-y-1 text-center">
                Sprawdź plan dla Twojej firmy
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 relative group w-full max-w-md lg:max-w-none mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-2xl blur opacity-25"></div>
            <div className="relative aspect-square">
              <img src={ja} alt="Ekspert ds. technologii webowych i reklam" className="rounded-2xl shadow-2xl w-full h-full mx-auto object-cover border border-white/10" />
              <div className="absolute -bottom-6 -left-6 bg-[#121a44]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl hidden sm:block z-20">
                <p className="text-2xl font-bold">Lokalny Ekspert</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Działam u Ciebie: Śląsk, Opole, Wrocław</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- 2. P (PROBLEM) & I (IMPLIKACJE) --- */}
        <section className="relative z-10 py-24 bg-gradient-to-b from-transparent to-[#121a44]/20 border-y border-white/5">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Dlaczego tracisz klientów na rzecz gorszej konkurencji?</h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Prawdopodobnie masz świetną usługę, ale to nie wystarcza. Twój system pozyskiwania nowych zleceń przypomina dziurawe wiadro. Zobacz, co powstrzymuje Twój biznes:
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <div className="bg-white/[0.02] border border-red-500/20 p-8 rounded-3xl relative overflow-hidden hover:bg-white/[0.04] transition-all">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-3"><span className="text-red-500 text-2xl">✖</span> Jesteś niewidoczny w Google</h3>
                <p className="text-gray-400 leading-relaxed">Twój klient szuka usług w internecie. Kogo znajduje? Konkurencję. Często droższą i gorszą, ale zgarniają zlecenia, bo po prostu ich widać.</p>
              </div>

              <div className="bg-white/[0.02] border border-red-500/20 p-8 rounded-3xl relative overflow-hidden hover:bg-white/[0.04] transition-all">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-3"><span className="text-red-500 text-2xl">✖</span> Sprzedażowy chaos</h3>
                <p className="text-gray-400 leading-relaxed">Opierasz się na poleceniach. To świetne, ale nie daje stabilności. Budzisz się w poniedziałek i nie wiesz, czy w tym miesiącu zamkniesz budżet.</p>
              </div>

              <div className="bg-white/[0.02] border border-red-500/20 p-8 rounded-3xl relative overflow-hidden hover:bg-white/[0.04] transition-all">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-3"><span className="text-red-500 text-2xl">✖</span> Przepalony budżet Ads</h3>
                <p className="text-gray-400 leading-relaxed">Próbowałeś reklam. Klient kliknął, czekał 5 sekund na załadowanie powolnego WordPressa, zobaczył sztuczne zdjęcia i sfrustrowany natychmiast uciekł.</p>
              </div>

              <div className="bg-white/[0.02] border border-red-500/20 p-8 rounded-3xl relative overflow-hidden hover:bg-white/[0.04] transition-all">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-3"><span className="text-red-500 text-2xl">✖</span> Technologiczne użeranie się</h3>
                <p className="text-gray-400 leading-relaxed">Jesteś zajęty ratowaniem biznesu. Nie masz czasu na wtyczki, szablony, wirusy czy naukę IT. Chcesz, żeby strona internetowa po prostu generowała zysk.</p>
              </div>
            </div>

            <div className="text-center">
              <strong className="inline-block text-white text-xl md:text-2xl font-medium bg-[#5846df]/10 border border-[#5846df]/30 py-6 px-8 rounded-2xl shadow-[0_0_30px_rgba(88,70,223,0.15)]">
                Twoja strona  internetowa to Twój sprzedawca. Jeśli jest powolna i przestarzała – to tracisz potencjalnie zapytania każdego dnia.
              </strong>
            </div>
          </div>
        </section>

        {/* --- 3. N (NEED-PAYOFF) - PRZED I PO --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Koniec z chaosem. Czas na stabilność.</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Zobacz, jak zmieni się Twoja codzienność, gdy przestaniesz polegać na poleceniasz, a zaczniesz na  Moim systemie.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-red-500/5 border border-red-500/20 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-800" />
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-4">
                <span className="w-12 h-12 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center text-2xl">✖</span>
                Twoja obecna sytuacja
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4"><span className="text-red-500 text-xl mt-1">✕</span><p className="text-gray-300">Wydajesz pieniądze na reklamy, ludzie klikają, ale znikają z powolnej i awaryjnej strony.</p></li>
                <li className="flex items-start gap-4"><span className="text-red-500 text-xl mt-1">✕</span><p className="text-gray-300">Masz zdjęcia z gotowych baz, które nie wzbudzają zaufania</p></li>
                <li className="flex items-start gap-4"><span className="text-red-500 text-xl mt-1">✕</span><p className="text-gray-300">Poprzedni "twórca" zrobił stronę i zniknął. Zostałeś sam z systemem, którego nie rozumiesz.</p></li>
                <li className="flex items-start gap-4"><span className="text-red-500 text-xl mt-1">✕</span><p className="text-gray-300">Liczysz na polecenia. Jeśli telefon nie dzwoni, nie masz pojęcia, skąd wziąć zlecenia na kolejny miesiąc.</p></li>
              </ul>
            </div>

            <div className="bg-gradient-to-b from-[#5846df]/10 to-[#3b82f6]/5 border border-[#5846df]/30 rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden shadow-[0_0_40px_rgba(88,70,223,0.15)] transform md:-translate-y-4">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6]" />
              <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-4">
                <span className="w-12 h-12 bg-[#5846df]/20 text-[#8b7df0] rounded-full flex items-center justify-center text-2xl">✔</span>
                Z Systemem Arcadioss
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4"><span className="text-[#3b82f6] text-xl mt-1">✓</span><p className="text-gray-300">Otrzymujesz stronę w technologii <b>React</b>. Błyskawiczne ładowanie drastycznie obniża koszty w Google Ads.</p></li>
                <li className="flex items-start gap-4"><span className="text-[#3b82f6] text-xl mt-1">✓</span><p className="text-gray-300">Przyjeżdżam do Ciebie i robię <b>profesjonalną sesję fotograficzną</b>. W ten sposób wzbudzasz zaufanie klientów.</p></li>
                <li className="flex items-start gap-4"><span className="text-[#3b82f6] text-xl mt-1">✓</span><p className="text-gray-300">Konfiguruję reklamy i optymalizuję Mapy Google. <br></br>  <b>Masz stałego partnera, na którego możesz liczyć</b>.</p></li>
                <li className="flex items-start gap-4"><span className="text-[#3b82f6] text-xl mt-1">✓</span><p className="text-gray-300">Odzyskujesz kontrolę. Masz maszynkę, która dzień i noc zbiera dla Ciebie zapytania od nowych klientów</p></li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- 4. SZCZEGÓŁY ROZWIĄZANIA (PRZEWAGA REACTA) --- */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 pt-0">
          <div className="text-center mb-16">
            <span className="text-[#3b82f6] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Zdejmuję problem z Twoich barków</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Jeden ekspert. Kompletny mechanizm.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-10 rounded-[2.5rem] hover:-translate-y-2 transition-all">
              <div className="text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-[#5846df]/20 text-white">⚡</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Przewaga Technologii React</h3>
              <p className="text-gray-400 leading-relaxed">
                95% Twojej konkurencji męczy się z wolnym, podatnym na ataki hakerskie WordPressem, pełnym niepotrzebnych wtyczek. Ja koduję od zera w <b>React</b> (technologii Facebooka i Netflixa). Co to oznacza dla Ciebie? Strona ładuje się w ułamku sekundy, jest pancernie bezpieczna, a algorytmy Google premiują ją wyższymi pozycjami i tańszymi kliknięciami.
              </p>
            </div>

            <div className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-10 rounded-[2.5rem] hover:-translate-y-2 transition-all">
              <div className="text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-[#3b82f6]/20 text-white">📸</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Autentyczność (Sesja Foto u Ciebie)</h3>
              <p className="text-gray-400 leading-relaxed">
                Zaufania nie kupisz na stocku. Przyjeżdżam z profesjonalnym sprzętem do Twojej firmy. Pokazujemy Ciebie, Twoich ludzi i procesy. W branży B2B klient ufa specjaliście, którego może zobaczyć. Od razu stawiasz mur zaufania, przez który konkurencja nie przejdzie.
              </p>
            </div>

            <div className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-10 rounded-[2.5rem] hover:-translate-y-2 transition-all">
              <div className="text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white">📍</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Dominacja Lokalna w Google</h3>
              <p className="text-gray-400 leading-relaxed">
                Sama strona to nie wszystko. Optymalizuję Twoją wizytówkę Google Moja Firma i ustawiam kampanie reklamowe. Kiedy klient szuka Twoich usług w internecie, to wyświetlasz się jako lokalny ekspert.
              </p>
            </div>

            <div className="relative overflow-hidden bg-white/[0.03] border border-white/10 p-10 rounded-[2.5rem] hover:-translate-y-2 transition-all">
              <div className="text-4xl mb-6 w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white">🎯</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Przewidywalne Leady z Google Ads</h3>
              <p className="text-gray-400 leading-relaxed">
                Kiedy mechanizm jest gotowy i szybki, uruchamiam kampanie reklamowe Google Ads. Przyciągam na twoją stronę klientów z wysoką intencją zakupową. Ty zajmujesz się wycenami, a ja pilnuję, żeby telefon nie przestał dzwonić.
              </p>
            </div>
          </div>
        </section>

        {/* --- 5. CERTYFIKATY --- */}
        <section className="relative z-10 py-24 bg-[#0a122b] overflow-hidden border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter mb-6">Wiedza poparta <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">certyfikatami</span></h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">Zero zgadywania. Strategia oparta na twardej, potwierdzonej wiedzy.</p>
            </div>
            <Swiper modules={[Autoplay, Pagination]} spaceBetween={30} slidesPerView={1} loop={true} autoplay={{ delay: 3500 }} pagination={{ clickable: true, dynamicBullets: true }} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }} className="pb-16">
              {CERT_IMAGES.map((img) => (
                <SwiperSlide key={img.id}>
                  <div onClick={() => { setActiveImage(img); setLightboxOpen(true); }} className="h-full bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden flex items-center justify-center group cursor-pointer shadow-lg hover:border-[#5846df]/50 transition-colors">
                    <img src={img.src} alt={img.alt} className="w-full h-64 lg:h-80 object-contain p-6 bg-[#0a122b]" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {lightboxOpen && activeImage && (
            <div className="cert-lightbox-backdrop" onClick={() => setLightboxOpen(false)}>
              <button className="absolute top-6 right-6 z-[1010] bg-white/10 p-3 rounded-full text-white hover:bg-white/30 transition-colors">✖</button>
              <img src={activeImage.src} alt={activeImage.alt} className="cert-lightbox-img" onClick={(e) => e.stopPropagation()} />
            </div>
          )}
        </section>

        {/* --- 6. OPINIE --- */}
        <section className="relative z-10 py-24 bg-gradient-to-b from-[#121a44]/20 to-[#121a44]/50 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-16">Twarde wyniki klientów</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {REVIEWS.slice(0, 3).map((opinia) => (
                <div key={opinia.id} className="bg-[#121a44]/50 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm relative text-left flex flex-col justify-between hover:border-[#5846df]/50 transition-colors">
                  <div>
                    <span className="text-5xl text-[#5846df] absolute top-6 right-8 opacity-20">"</span>
                    <div className="text-yellow-400 mb-4 flex gap-1 text-lg">{'★'.repeat(opinia.rating)}</div>
                    <p className="text-gray-300 italic mb-8">"{opinia.text}"</p>
                  </div>
                  <div>
                    <p className="font-bold text-white text-lg">{opinia.name}</p>
                    <p className="text-sm text-[#8b7df0]">Lokalny Przedsiębiorca</p>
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
              Cały proces bierzemy na siebie. Wystarczą 3 proste kroki do uwolnienia się od chaosu.
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-[#5846df] to-[#3b82f6] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Niezobowiązująca rozmowa", desc: "Zostawiasz kontakt. Analizujemy Twój rynek lokalny i sprawdzamy, gdzie uciekają Twoje pieniądze." },
              { step: "02", title: "Fotografia i Kodowanie", desc: "Robimy zdjęcia w Twojej firmie. Koduję Twoją nową, błyskawiczną platformę w technologii React." },
              { step: "03", title: "Start i zapytania", desc: "Uruchamiamy system i reklamy. Otrzymujesz stabilne źródło klientów i moje stałe wsparcie." }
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

        {/* --- 8. FAQ - ZBIJANIE OBIEKCJI (NOWOŚĆ) --- */}
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Masz obawy? Rozumiem to.</h2>
            <p className="text-gray-400">Oto odpowiedzi na najczęstsze pytania przedsiębiorców przed rozpoczęciem współpracy.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Czy będę musiał sam pisać teksty na stronę?", a: "Absolutnie nie. Ty jesteś ekspertem w swoim fachu, a ja w sprzedaży w internecie. Podczas krótkiej rozmowy zadam Ci kilka pytań, a resztę (tzw. copywriting sprzedażowy) biorę na siebie." },
              { q: "Dlaczego React, a nie tańszy WordPress?", a: "Ponieważ 'tanio' na początku, oznacza drogo w eksploatacji. Strony na WordPressie ładują się powoli, co sprawia, że klienci uciekają, a Ty płacisz Google Ads za puste kliknięcia. React to technologia, w której powstał m.in. Netflix – zapewnia błyskawiczne działanie i odporność na ataki wirusów." },
              { q: "Nie mam czasu na sesję zdjęciową...", a: "Szanuję Twój czas. Sesja zajmuje zazwyczaj około 1-2 godzin. Przyjeżdżam do Ciebie, robimy konkretne ujęcia Twojej pracy, sprzętu i Ciebie. Ten jeden wysiłek będzie procentował przez lata, budując gigantyczne zaufanie u Twoich przyszłych klientów." },
              { q: "Co się stanie po wdrożeniu strony?", a: "Nie zostawiam Cię samego z technologią. Zapewniam szkolenie, pełną obsługę Twoich kampanii reklamowych i wsparcie techniczne. Masz zewnętrzny 'dział marketingu' w jednej osobie." }
            ].map((faq, i) => (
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

        {/* --- 9. FORMULARZ CTA --- */}
        <section id="audyt" className="relative z-10 py-24 bg-[#0a122b] border-t border-white/5">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Gotowy wyprzedzić konkurencję?</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Wypełnij krótki formularz na temat swojej firmy. Na kolejnej stronie wybierzesz termin nieozobowiązującej rozmowy, podczas której omówimy strategię dla Twojej firmy.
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
                    <span className="text-lg">{isSubmitting ? "Przetwarzanie..." : "Umawiam się na rozmowę"}</span>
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