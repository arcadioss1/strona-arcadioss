import React, { useState, useEffect } from "react";
// Import Swiper.js
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Helmet } from "react-helmet-async";
// Import stylów Swipera
import "swiper/css";
import "swiper/css/pagination";

// Import obrazów certyfikatów
import certJavascript from "../assets/certyfikaty/javascript.png";
import certKursWordpress from "../assets/certyfikaty/kurswordpress.jpg";
import certProjektowanie from "../assets/certyfikaty/projektowaniestroninternetowych.jpg";
import certSEO from "../assets/certyfikaty/SEO.jpg";
import certWizytowki from "../assets/certyfikaty/wizytowki-google.jpg";
import certWordpress from "../assets/certyfikaty/Wordpress.jpg";

const CERT_IMAGES = [
  { id: 1, src: certJavascript, alt: "JavaScript Certificate" },
  { id: 2, src: certKursWordpress, alt: "Kurs Wordpress" },
  { id: 3, src: certProjektowanie, alt: "Projektowanie stron" },
  { id: 4, src: certSEO, alt: "SEO Certificate" },
  { id: 5, src: certWizytowki, alt: "Wizytówki Google" },
  { id: 6, src: certWordpress, alt: "Wordpress Certificate" },
];

const Certyfikaty = () => {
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

  return (
    <>
    <Helmet>
        <title>Certyfikaty i Kompetencje IT | Arcadioss.pl</title>
        <meta 
          name="description" 
          content="Zobacz potwierdzone certyfikaty z zakresu programowania JavaScript, tworzenia stron WordPress oraz pozycjonowania SEO. Gwarancja profesjonalizmu i aktualnej wiedzy." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/certyfikaty" />
      </Helmet>
    <section className="py-24 bg-[#0a122b] text-white relative overflow-hidden">
      {/* Subtelna poświata w tle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#5846df]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#5846df] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Ekspertyza i Zaufanie
          </span>
          <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">
            Nasze <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Certyfikaty</span>
          </h2>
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
                className="h-full bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden flex items-center justify-center group hover:border-[#5846df]/50 transition-all duration-500 cursor-pointer"
              >
                <img src={img.src} alt={img.alt} className="w-full h-64 lg:h-80 object-contain p-6 bg-[#0a122b]" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Globalne style dla kropek Swipera, aby pasowały do motywu */}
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
        .cert-lightbox-backdrop { position: fixed; inset:0; background: rgba(0,0,0,0.7); display:flex; align-items:center; justify-content:center; z-index:120; }
        .cert-lightbox-img { max-width:90%; max-height:90%; border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,0.6); }
      `}} />

      {/* Lightbox */}
      {lightboxOpen && activeImage && (
        <div className="cert-lightbox-backdrop" onClick={() => setLightboxOpen(false)}>
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
            aria-label="Zamknij"
            className="absolute top-6 right-6 z-40 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img src={activeImage.src} alt={activeImage.alt} className="cert-lightbox-img" />
        </div>
      )}
    </section>
    </>
  );
};

export default Certyfikaty;