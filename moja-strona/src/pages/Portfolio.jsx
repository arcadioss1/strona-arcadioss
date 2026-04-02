import { PROJECTS } from "../data/projects.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async"; // lub 'react-helmet'
const CATEGORIES = ["Wszystkie", "Strony WWW", "E-commerce", "Fotografia", "Projektowanie graficzne"];


export default function Portfolio() {
  const [filter, setFilter] = useState("Wszystkie");
  const [selectedImg, setSelectedImg] = useState(null);
  const navigate = useNavigate();

  const filteredProjects = filter === "Wszystkie" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  // Sprawdzanie, czy kategoria jest wizualna (powiększenie zdjęcia)
  const isVisualCategory = (category) => 
    ["Fotografia", "Projektowanie graficzne"].includes(category);

  // Obsługa kliknięcia w całą kartę
  const handleCardClick = (project) => {
    if (isVisualCategory(project.category)) {
      setSelectedImg(project.img);
    } else {
      window.open(project.link, "_blank", "noreferrer");
    }
  };

  return (
    <>
    <Helmet>
        <title>Portfolio Realizacji | Strony WWW, E-commerce, Design | Arcadioss.pl</title>
        <meta 
          name="description" 
          content="Zobacz wybrane projekty z zakresu tworzenia stron internetowych, sklepów online oraz profesjonalnej fotografii. Sprawdź, jak pomagam markom wyróżnić się w sieci." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/portfolio" />
      </Helmet>
    
    <div className="min-h-screen bg-[#0a122b] text-white pt-32 pb-20 selection:bg-[#5846df]/30">
      {/* Dekoracyjne tło */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#5846df]/5 blur-[120px]" />
        <div className="absolute bottom-0 left-[-10%] w-[400px] h-[400px] rounded-full bg-[#3b82f6]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#5846df] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Nasze Realizacje
          </span>
          <h1 className="text-5xl lg:text-7xl font-black mb-8 tracking-tighter">
            Projekty, które <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">robią różnicę</span>
          </h1>
          
          {/* Filtry */}
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                  filter === cat 
                  ? "bg-[#5846df] border-[#5846df] text-white shadow-[0_0_20px_rgba(88,70,223,0.4)]" 
                  : "bg-transparent border-white/10 text-gray-400 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Siatka projektów */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => handleCardClick(project)}
              className="group relative overflow-hidden rounded-[2rem] bg-[#121a44] aspect-[4/5] lg:aspect-square border border-white/5 transition-all duration-500 hover:border-[#5846df]/50 cursor-pointer shadow-lg hover:shadow-[#5846df]/10"
            >
              {/* Zdjęcie w tle */}
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              
              {/* Overlay z informacjami */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a122b] via-[#0a122b]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[#8b7df0] text-xs font-bold uppercase tracking-widest mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  
                  {/* Przycisk wizualny (teraz tylko jako ozdoba, bo cała karta jest klikalna) */}
                  <div className="inline-flex items-center gap-2 bg-white text-[#0a122b] px-6 py-3 rounded-xl font-bold text-sm group-hover:bg-[#5846df] group-hover:text-white transition-colors">
                    {isVisualCategory(project.category) ? "Powiększ obraz 🔍" : "Zobacz projekt →"}
                  </div>
                </div>
              </div>
              
              {/* Statyczna etykieta (znika po najechaniu) */}
              <div className="absolute bottom-6 left-6 z-10 group-hover:opacity-0 group-hover:invisible transition-all duration-300">
                 <p className="text-white font-bold bg-[#0a122b]/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-sm">
                   {project.title}
                 </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal do zdjęć */}
        {selectedImg && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 cursor-zoom-out animate-in fade-in duration-300"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 text-white text-5xl hover:text-[#5846df]">&times;</button>
            <img 
              src={selectedImg} 
              alt="Powiększony widok" 
              className="max-w-full max-h-full object-contain rounded-xl shadow-2xl animate-in zoom-in duration-300"
            />
          </div>
        )}

        {/* CTA Sekcja */}
        <div className="mt-32 text-center p-12 rounded-[3rem] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5">
          <h2 className="text-3xl font-bold mb-4">Masz pomysł na projekt?</h2>
          <button 
            onClick={(e) => { e.stopPropagation(); navigate("/kontakt"); }}
            className="bg-[#5846df] hover:bg-[#452ecf] text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-xl hover:-translate-y-1 active:scale-95"
          >
            Napisz do nas
          </button>
        </div>
      </div>
    </div>
    </>
  );
}