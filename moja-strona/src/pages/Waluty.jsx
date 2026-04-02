import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

export default function Waluty() {
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("PLN");
  const [result, setResult] = useState(0);
  const [unitRate, setUnitRate] = useState(0); // Kurs dla 1 jednostki
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch("https://api.nbp.pl/api/exchangerates/tables/a/?format=json");
        const data = await response.json();
        const extractedRates = data[0].rates.reduce((acc, rate) => {
          acc[rate.code] = rate.mid;
          return acc;
        }, { PLN: 1 });
        
        setRates(extractedRates);
        setLoading(false);
      } catch (err) {
        console.error("Błąd pobierania kursów:", err);
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  useEffect(() => {
    if (rates[fromCurrency] && rates[toCurrency]) {
      // Obliczanie kursu jednostkowego
      const singleUnit = (1 * rates[fromCurrency]) / rates[toCurrency];
      setUnitRate(singleUnit.toFixed(4));

      // Obliczanie wyniku dla wpisanej kwoty
      const conversion = (amount * rates[fromCurrency]) / rates[toCurrency];
      setResult(conversion.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  return (
    <>
      <Helmet>
        <title>Darmowy kalkulator walut online | Kursy NBP | Arcadioss.pl</title>
        <meta name="description" content="Sprawdź aktualne kursy walut. Przeliczaj PLN, EUR, USD w czasie rzeczywistym." />
      </Helmet>

      <div className="min-h-screen bg-[#0a122b] text-white selection:bg-[#5846df]/30 relative overflow-hidden">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#5846df]/10 blur-[120px]" />
          <div className="absolute bottom-[10%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#3b82f6]/10 blur-[100px]" />
        </div>

        <section className="relative max-w-4xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase bg-[#5846df]/20 text-[#8b7df0] rounded-full border border-[#5846df]/30">
              Stan na dzień: {today}
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              Kalkulator <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Walut</span>
            </h1>
          </div>

          <div className="relative group max-w-2xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-3xl blur opacity-20"></div>
            
            <div className="relative bg-[#121a44]/50 backdrop-blur-md p-8 lg:p-12 rounded-3xl border border-white/10 shadow-xl">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin w-10 h-10 border-4 border-[#5846df] border-t-transparent rounded-full mx-auto mb-4"></div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 ml-2">Kwota</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-2xl font-bold focus:outline-none focus:border-[#5846df] transition-all"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-4 relative">
                    <div className="w-full">
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 ml-2">Z waluty</label>
                      <select
                        value={fromCurrency}
                        onChange={(e) => setFromCurrency(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-bold focus:outline-none focus:border-[#5846df] appearance-none cursor-pointer"
                      >
                        {Object.keys(rates).map(code => <option key={code} value={code} className="bg-[#0a122b]">{code}</option>)}
                      </select>
                    </div>

                    <button 
                      onClick={handleSwap}
                      className="mt-6 p-4 bg-[#5846df] hover:bg-[#452ecf] rounded-full shadow-lg shadow-[#5846df]/30 transition-all hover:rotate-180 active:scale-90 z-10"
                    >
                      <span className="text-xl block">⇅</span>
                    </button>

                    <div className="w-full">
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 ml-2">Na walutę</label>
                      <select
                        value={toCurrency}
                        onChange={(e) => setToCurrency(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-bold focus:outline-none focus:border-[#3b82f6] appearance-none cursor-pointer"
                      >
                        {Object.keys(rates).map(code => <option key={code} value={code} className="bg-[#0a122b]">{code}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Wynik i Kurs Jednostkowy */}
                  <div className="pt-10 border-t border-white/5 text-center">
                    {/* TO JEST NOWY WIERSZ */}
                    <p className="text-[#8b7df0] font-medium text-lg mb-4 bg-[#5846df]/10 inline-block px-4 py-1 rounded-full">
                      1 {fromCurrency} = {unitRate} {toCurrency}
                    </p>
                    
                    <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-3 font-bold">Wynik przeliczenia</p>
                    <div className="text-5xl lg:text-7xl font-black text-white tracking-tighter">
                      {result} <span className="text-[#5846df] text-3xl lg:text-4xl">{toCurrency}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}