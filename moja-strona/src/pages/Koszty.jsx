import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";

export default function Koszty() {
  const [brutto, setBrutto] = useState(5000);
  const [umowa, setUmowa] = useState("UOP"); // UOP, UZ, UOD
  const [isPPK, setIsPPK] = useState(false);
  const [isStudentUZ, setIsStudentUZ] = useState(false);

  const STAWKI = {
    emerytalna: 0.0976,
    rentowa: 0.065,
    wypadkowa: 0.0167,
    fp: 0.0245,
    fgsp: 0.001,
    ppk: 0.015,
  };

  const obliczenia = useMemo(() => {
    const b = parseFloat(brutto) || 0;
    let emerytalna = 0, rentowa = 0, wypadkowa = 0, fp = 0, fgsp = 0, ppk = 0;

    if (umowa === "UOP") {
      emerytalna = b * STAWKI.emerytalna;
      rentowa = b * STAWKI.rentowa;
      wypadkowa = b * STAWKI.wypadkowa;
      fp = b * STAWKI.fp;
      fgsp = b * STAWKI.fgsp;
      ppk = isPPK ? b * STAWKI.ppk : 0;
    } 
    else if (umowa === "UZ") {
      if (!isStudentUZ) {
        emerytalna = b * STAWKI.emerytalna;
        rentowa = b * STAWKI.rentowa;
        wypadkowa = b * STAWKI.wypadkowa;
        fp = b * STAWKI.fp;
        fgsp = b * STAWKI.fgsp;
      }
    }

    const sumaSkladek = emerytalna + rentowa + wypadkowa + fp + fgsp + ppk;
    const total = b + sumaSkladek;

    return {
      emerytalna: emerytalna.toFixed(2),
      rentowa: rentowa.toFixed(2),
      wypadkowa: wypadkowa.toFixed(2),
      fp: fp.toFixed(2),
      fgsp: fgsp.toFixed(2),
      ppk: ppk.toFixed(2),
      sumaSkladek: sumaSkladek.toFixed(2),
      total: total.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      narzutProcentowy: b > 0 ? ((sumaSkladek / b) * 100).toFixed(2) : 0
    };
  }, [brutto, umowa, isPPK, isStudentUZ]);

  return (
    <>
      <Helmet>
        <title>Kalkulator Kosztów Pracownika | Arcadioss.pl</title>
                <meta name="description" content="Darmowy i szybki kalkulator kosztów pracodawcy przy zatrudnianiu pracownika" />

      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
              Koszt <span className="text-[#3b82f6]">Zatrudnienia</span> 2026
            </h1>
            <p className="text-gray-400">Wybierz rodzaj umowy i oblicz realne wydatki firmy.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#121a44]/50 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem]">
                <div className="mb-8">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">Rodzaj Umowy</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["UOP", "UZ", "UOD"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setUmowa(type)}
                        className={`py-3 rounded-xl font-bold transition-all ${umowa === type ? 'bg-[#3b82f6] text-white shadow-lg shadow-[#3b82f6]/30' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">Kwota Brutto</label>
                  <input
                    type="number"
                    value={brutto}
                    onChange={(e) => setBrutto(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-2xl font-bold focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>

                <div className="space-y-3">
                  {umowa === "UOP" && (
                    <button onClick={() => setIsPPK(!isPPK)} className={`w-full flex justify-between p-4 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${isPPK ? 'border-[#3b82f6] bg-[#3b82f6]/10' : 'border-white/5 bg-white/5 text-gray-500'}`}>
                      Wpłata PPK (1.5%) <span>{isPPK ? "TAK" : "NIE"}</span>
                    </button>
                  )}
                  {umowa === "UZ" && (
                    <button onClick={() => setIsStudentUZ(!isStudentUZ)} className={`w-full flex justify-between p-4 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${isStudentUZ ? 'border-[#2dd4bf] bg-[#2dd4bf]/10' : 'border-white/5 bg-white/5 text-gray-500'}`}>
                      Status Studenta (-26 lat) <span>{isStudentUZ ? "TAK" : "NIE"}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#121a44]/80 border border-white/10 p-10 rounded-[2.5rem] shadow-2xl relative">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Całkowity koszt pracodawcy</p>
                    <h2 className="text-6xl font-black mt-2 tracking-tighter">{obliczenia.total} <small className="text-lg text-gray-600">PLN</small></h2>
                  </div>
                  <div className="bg-[#3b82f6]/20 text-[#3b82f6] px-4 py-2 rounded-2xl font-black text-sm">
                    +{obliczenia.narzutProcentowy}%
                  </div>
                </div>

                <div className="space-y-4 font-medium">
                  <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                    <span className="text-gray-400">ZUS Emerytalny</span>
                    <span>{obliczenia.emerytalna} zł</span>
                  </div>
                  <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                    <span className="text-gray-400">ZUS Rentowy</span>
                    <span>{obliczenia.rentowa} zł</span>
                  </div>
                  <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                    <span className="text-gray-400">ZUS Wypadkowy</span>
                    <span>{obliczenia.wypadkowa} zł</span>
                  </div>
                  <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                    <span className="text-gray-400">Fundusz Pracy</span>
                    <span>{obliczenia.fp} zł</span>
                  </div>
                  <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                    <span className="text-gray-400">FGŚP</span>
                    <span>{obliczenia.fgsp} zł</span>
                  </div>
                  {isPPK && umowa === "UOP" && (
                    <div className="flex justify-between p-4 bg-[#3b82f6]/10 rounded-2xl text-[#3b82f6]">
                      <span>Koszt PPK</span>
                      <span>{obliczenia.ppk} zł</span>
                    </div>
                  )}
                </div>

                <div className="mt-10 p-6 border-2 border-dashed border-white/10 rounded-3xl text-center">
                  <p className="text-xs text-gray-500 uppercase font-black tracking-widest mb-2">Suma wszystkich składek</p>
                  <p className="text-3xl font-black text-[#2dd4bf]">{obliczenia.sumaSkladek} zł</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}