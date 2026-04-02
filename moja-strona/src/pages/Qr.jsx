import React, { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import QRCode from "qrcode";

export default function Qr() {
  const [url, setUrl] = useState("");
  const [qrImage, setQrImage] = useState("");
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  const generateQrCode = async (e) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    try {
      // Generujemy QR jako DataURL (do wyświetlenia w <img>)
      const dataUrl = await QRCode.toDataURL(url, {
        width: 1000,
        margin: 2,
        color: {
          dark: "#0a122b", // Ciemny kolor z Twojego motywu
          light: "#ffffff",
        },
      });
      setQrImage(dataUrl);
    } catch (err) {
      console.error("Błąd podczas generowania QR:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadQrCode = () => {
    const link = document.createElement("a");
    link.href = qrImage;
    link.download = "kod-qr-arcadioss.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Helmet>
        <title>Darmowy generator Kodów QR | Arcadioss.pl</title>
        <meta name="description" content="Darmowy i szybki generator kodów QR. Wprowadź adres URL i pobierz gotowy kod dla swojej firmy." />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 relative overflow-hidden">
        {/* Background Decor - spójny z Home.jsx */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
          <div className="absolute bottom-[10%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
        </div>

        <section className="relative max-w-4xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
              Narzędzia Marketingowe
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              Generator <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Kodów QR</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Wklej link do swojej strony, menu restauracji lub wizytówki, a my błyskawicznie stworzymy dla Ciebie gotowy do druku kod QR.
            </p>
          </div>

          <div className="relative group max-w-xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
            
            <div className="relative bg-[#121a44]/50 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl">
              <form onSubmit={generateQrCode} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Adres URL Twojej strony</label>
                  <input
                    type="url"
                    required
                    placeholder="https://twojastrona.pl"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-[#5846df] transition-all text-white placeholder:text-gray-600"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#5846df] hover:bg-[#452ecf] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#5846df]/30 active:scale-[0.98]"
                >
                  {loading ? "Generowanie..." : "Generuj Kod QR"}
                </button>
              </form>

              {qrImage && (
                <div className="mt-12 flex flex-col items-center animate-in fade-in zoom-in duration-500">
                  <div className="p-4 bg-white rounded-2xl mb-8 shadow-2xl">
                    <img src={qrImage} alt="Twój kod QR" className="w-64 h-64" />
                  </div>
                  
                  <button
                    onClick={downloadQrCode}
                    className="flex items-center gap-2 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                  >
                    <span>Pobierz obraz (.png)</span>
                    <span className="text-xl">⬇️</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}