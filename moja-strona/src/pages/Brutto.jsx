import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";

export default function Brutto() {
  const [amount, setAmount] = useState(100);
  const [vatRate, setVatRate] = useState(23);
  const [mode, setMode] = useState("NETTO_TO_BRUTTO");

  const vatInfo = [
    { rate: 23, label: "Podstawowa", desc: "Elektronika, paliwa, usługi profesjonalne, większość towarów konsumpcyjnych." },
    { rate: 8, label: "Obniżona", desc: "Budownictwo objęte programem mieszkaniowym, usługi medyczne, bilety na wydarzenia." },
    { rate: 5, label: "Obniżona", desc: "Podstawowe produkty spożywcze, książki drukowane oraz czasopisma specjalistyczne." },
    { rate: 0, label: "Eksport", desc: "Transport międzynarodowy oraz wewnątrzwspólnotowa dostawa towarów (WDT)." },
  ];

  const wynik = useMemo(() => {
    const val = parseFloat(amount) || 0;
    const rate = vatRate / 100;
    let netto, brutto, podatek;

    if (mode === "BRUTTO_TO_NETTO") {
      brutto = val;
      netto = brutto / (1 + rate);
      podatek = brutto - netto;
    } else {
      netto = val;
      brutto = netto * (1 + rate);
      podatek = brutto - netto;
    }

    return {
      netto: netto.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      brutto: brutto.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      podatek: podatek.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    };
  }, [amount, vatRate, mode]);

  return (
    <>
      <Helmet>
        <title>Kalkulator VAT 2026 | Brutto - Netto | Arcadioss.pl</title>
      </Helmet>

      {/* Główny kontener z dużym odstępem górnym (py-32) */}
      <div className="min-h-screen bg-[#0a122b] text-white py-32 px-6 relative overflow-hidden font-sans">
        
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3b82f6]/5 blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#5846df]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <header className="text-center mb-20">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-black tracking-widest uppercase bg-[#3b82f6]/10 text-[#60a5fa] rounded-full border border-[#3b82f6]/20">
              Aktualizacja: Marzec 2026
            </span>
            <h1 className="text-5xl lg:text-7xl font-black mb-6 tracking-tight">
              Kalkulator <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3b82f6] to-[#8b7df0]">VAT</span>
            </h1>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              Precyzyjne narzędzie do rozliczeń podatkowych.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-24">
            {/* INPUT PANEL */}
            <div className="lg:col-span-5 bg-[#121a44]/40 backdrop-blur-2xl border border-white/10 p-10 rounded-[3rem] shadow-2xl">
              <div className="space-y-10">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#3b82f6] mb-5 ml-1">Kierunek przeliczenia</label>
                  <div className="flex bg-[#0a122b]/50 p-1.5 rounded-2xl border border-white/5">
                    <button
                      onClick={() => setMode("NETTO_TO_BRUTTO")}
                      className={`flex-1 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${mode === "NETTO_TO_BRUTTO" ? 'bg-[#3b82f6] text-white shadow-xl' : 'text-gray-500 hover:text-white'}`}
                    >
                      Netto → Brutto
                    </button>
                    <button
                      onClick={() => setMode("BRUTTO_TO_NETTO")}
                      className={`flex-1 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${mode === "BRUTTO_TO_NETTO" ? 'bg-[#3b82f6] text-white shadow-xl' : 'text-gray-500 hover:text-white'}`}
                    >
                      Brutto → Netto
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#3b82f6] mb-5 ml-1">Kwota do przeliczenia</label>
                  <div className="relative group">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-[#0a122b]/30 border border-white/10 rounded-3xl px-8 py-6 text-4xl font-black focus:outline-none focus:border-[#3b82f6] transition-all group-hover:border-white/20"
                      placeholder="0.00"
                    />
                    <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-600 font-black text-xl">PLN</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#3b82f6] mb-5 ml-1">Wybierz stawkę VAT</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[23, 8, 5, 0].map((r) => (
                      <button
                        key={r}
                        onClick={() => setVatRate(r)}
                        className={`py-5 rounded-2xl font-black text-xl border-2 transition-all ${vatRate === r ? 'border-[#3b82f6] bg-[#3b82f6]/10 text-white' : 'border-white/5 bg-white/5 text-gray-500 hover:border-white/20'}`}
                      >
                        {r}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RESULTS PANEL */}
            <div className="lg:col-span-7 bg-[#121a44]/80 border border-white/10 p-12 rounded-[3.5rem] shadow-2xl relative">
              <div className="h-full flex flex-col justify-center">
                <div className="space-y-12">
                  <div className="flex justify-between items-center border-b border-white/5 pb-10">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Kwota Netto</p>
                      <h2 className="text-5xl font-bold tracking-tight">{wynik.netto} <span className="text-lg text-gray-600">zł</span></h2>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#3b82f6] mb-2">Wartość VAT ({vatRate}%)</p>
                      <h2 className="text-5xl font-bold text-[#3b82f6] tracking-tight">{wynik.podatek} <span className="text-lg opacity-40 text-white">zł</span></h2>
                    </div>
                  </div>

                  <div className="relative py-4 text-center">
                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-gray-600 mb-6">Kwota Brutto (Do zapłaty)</p>
                    <div className="text-8xl lg:text-9xl font-black tracking-tighter text-white inline-block">
                      {wynik.brutto}
                    </div>
                    <div className="text-xl font-bold text-[#3b82f6] mt-4 tracking-[0.2em]">PLN TOTAL</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* INFO SECTION */}
          <section className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-12">
            <h3 className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-12">Tabela stawek i zastosowania</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {vatInfo.map((v) => (
                <div key={v.rate} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-black text-[#3b82f6]">{v.rate}%</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded text-[9px] font-black uppercase tracking-widest">{v.label}</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed italic">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}