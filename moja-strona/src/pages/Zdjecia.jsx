import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import imageCompression from "browser-image-compression";

export default function Zdjecia() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [compressedFile, setCompressedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stats, setStats] = useState(null);
  
  // Lista dostępnych formatów (bez SVG, który wymaga innej technologii)
  const formats = [
    { label: "JPG", mime: "image/jpeg", ext: "jpg" },
    { label: "PNG", mime: "image/png", ext: "png" },
    { label: "WebP", mime: "image/webp", ext: "webp" },
    { label: "AVIF", mime: "image/avif", ext: "avif" },
  ];

  const [outputFormat, setOutputFormat] = useState(formats[0]);

  const handleImageUpload = async (e) => {
    const imageFile = e.target.files[0];
    if (!imageFile) return;

    setSelectedFile(imageFile);
    setIsProcessing(true);

    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
      fileType: outputFormat.mime, // Dynamiczne ustawienie formatu
    };

    try {
      const compressed = await imageCompression(imageFile, options);
      setCompressedFile(compressed);
      
      setStats({
        original: (imageFile.size / 1024 / 1024).toFixed(2),
        compressed: (compressed.size / 1024 / 1024).toFixed(2),
      });
    } catch (error) {
      console.error("Błąd podczas procesowania obrazu:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!compressedFile) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(compressedFile);
    
    // Generowanie nazwy z poprawnym rozszerzeniem
    const baseName = selectedFile.name.split('.').slice(0, -1).join('.');
    link.download = `optymalizacja_${baseName}.${outputFormat.ext}`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Helmet>
        <title>Darmowa kompresja i konwertowanie zdjęć| Arcadioss.pl</title>
                <meta name="description" content="Darmowy i szybki konwerter obrazów i kompresja zdjęć" />

      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">
              Optymalizator Formatu
            </h1>
            <p className="text-gray-400 font-medium tracking-wide text-lg">Konwertuj i kompresuj do najnowocześniejszych formatów webowych.</p>
          </div>

          <div className="bg-[#121a44]/50 backdrop-blur-xl border border-white/10 p-8 lg:p-12 rounded-[2rem] shadow-2xl">
            
            {/* Wybór formatu - Grid dla lepszej responsywności */}
            <div className="mb-10 text-center">
              <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-4 block">Wybierz format wyjściowy</label>
              <div className="flex flex-wrap justify-center gap-3">
                {formats.map((f) => (
                  <button
                    key={f.ext}
                    onClick={() => {
                      setOutputFormat(f);
                      setCompressedFile(null); // Reset przy zmianie formatu
                    }}
                    className={`px-8 py-3 rounded-2xl font-black transition-all duration-300 border ${
                      outputFormat.ext === f.ext 
                      ? "bg-[#5846df] border-[#5846df] text-white shadow-lg shadow-[#5846df]/30 scale-105" 
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:border-white/10"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Obszar wgrywania */}
            <div className="relative group border-2 border-dashed border-white/10 rounded-[1.5rem] p-16 text-center hover:border-[#5846df]/50 transition-all duration-500 bg-white/[0.02]">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">🖼️</div>
              <p className="text-xl font-bold mb-2">Przeciągnij zdjęcie</p>
              <p className="text-sm text-gray-500 font-medium">Zostanie skonwertowane do formatu <span className="text-[#8b7df0] font-bold">{outputFormat.label}</span></p>
            </div>

            {/* Status Procesowania */}
            {isProcessing && (
              <div className="mt-10 flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-[#5846df] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-[#8b7df0] font-black uppercase tracking-widest animate-pulse">Kodowanie {outputFormat.label}...</p>
              </div>
            )}

            {/* Sekcja Wynikowa */}
            {compressedFile && !isProcessing && (
              <div className="mt-10 p-8 bg-gradient-to-br from-white/[0.05] to-transparent rounded-[1.5rem] border border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#5846df]">Raport optymalizacji</span>
                    <div className="mt-2 space-y-1">
                      <p className="text-gray-400">Oryginał: <span className="text-white font-medium">{stats?.original} MB</span></p>
                      <p className="text-3xl font-black text-white italic">Nowy: <span className="text-[#3b82f6]">{stats?.compressed} MB</span></p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center md:items-end">
                    <div className="text-5xl font-black text-[#5846df] mb-2">
                      -{Math.round((1 - stats?.compressed / stats?.original) * 100)}%
                    </div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Mniejszy rozmiar pliku</p>
                  </div>
                </div>

                <button
                  onClick={downloadImage}
                  className="w-full mt-8 bg-white text-[#0a122b] hover:bg-[#5846df] hover:text-white py-5 rounded-2xl font-black transition-all duration-300 uppercase tracking-[0.2em] shadow-xl active:scale-[0.98]"
                >
                  Pobierz plik {outputFormat.ext}
                </button>
              </div>
            )}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center opacity-60">
            <div className="p-4">
              <h3 className="font-bold text-sm uppercase mb-2">Prywatność</h3>
              <p className="text-xs">Wszystko dzieje się w przeglądarce. Zdjęcia nie są wysyłane na serwer.</p>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm uppercase mb-2">Modern Web</h3>
              <p className="text-xs">Formaty AVIF i WebP są zalecane przez Google dla szybszego ładowania stron.</p>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm uppercase mb-2">Bez Limitów</h3>
              <p className="text-xs">Brak ograniczeń co do ilości zdjęć. Optymalizuj tyle, ile potrzebujesz.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}