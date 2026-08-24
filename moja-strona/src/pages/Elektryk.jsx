import React from "react";
import { Helmet } from "react-helmet-async";
import elektrykImg from "../assets/elektryk/elektryk-2.jpg";

export default function Elektryk() {
  const phoneNumber = "603 959 280";
  const phoneLink = "+48603959280";

  return (
    <>
      <Helmet>
        <title>Elektryk Opole - Usługi Elektryczne, Nowe Instalacje i Remonty</title>
        <meta 
          name="description" 
          content="Profesjonalny elektryk w Opolu. Wykonuję nowe instalacje elektryczne oraz remonty i modernizacje starych sieci. Zadzwoń: 603 959 280. Darmowa wycena!" 
        />
      </Helmet>

      {/* Jasne tło główne */}
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
        
        {/* SEKCJA HERO */}
        <div className="pt-12 md:pt-20 px-6 max-w-7xl mx-auto space-y-12 md:space-y-16">
          
          {/* RZĄD 1: NAGŁÓWEK */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
              Solidny <span className="text-amber-500">Elektryk</span> w Opolu i okolicach.
            </h1>
            <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-gray-600 tracking-tight">
              Bezpieczne i nowoczesne instalacje na lata.
            </h2>
          </div>

          {/* RZĄD 2: DWIE KOLUMNY */}
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
            
            {/* LEWA KOLUMNA: BULLET POINTY + KONTAKT */}
            <div className="order-2 lg:order-1 space-y-10 bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50">
              
              <div className="space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed font-medium">
                  Zajmuję się kompleksowym wykonawstwem. Od drobnych poprawek po pełne okablowanie nowego domu. Sprawdź, w czym mogę Ci pomóc:
                </p>
                <div className="space-y-5">
                  {[
                    "Tworzenie nowych instalacji od zera (domy, mieszkania, lokale)",
                    "Kompleksowe remonty i modernizacje starych instalacji",
                    "Wymiana i montaż rozdzielnic elektrycznych",
                    "Szybka diagnoza i usuwanie awarii",
                    "Darmowa wycena na terenie Opola i okolic"
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="flex-shrink-0 size-7 flex items-center justify-center rounded-full bg-amber-100 text-amber-600 text-xl font-bold mt-1">✓</span>
                      <p className="text-lg text-gray-700 font-medium">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sekcja Kontaktowa (Zamiast Formularza) */}
              <div className="space-y-6 border-t border-gray-100 pt-8 text-center md:text-left">
                <p className="text-gray-500 text-lg">
                  Potrzebujesz wyceny lub masz awarię? Nie trać czasu na pisanie wiadomości.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={`tel:${phoneLink}`}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-amber-500 text-white px-8 py-5 rounded-full font-extrabold text-2xl hover:bg-amber-600 transition-all transform active:scale-[0.97] shadow-lg shadow-amber-500/30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {phoneNumber}
                  </a>
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  Zadzwoń teraz. Odpowiadam najszybciej jak to możliwe.
                </p>
              </div>
            </div>

            {/* PRAWA KOLUMNA: ZDJĘCIE */}
            <div className="order-1 lg:order-2 self-center transform transition-all duration-700 hover:scale-[1.02] relative">
              {/* Delikatna poświata dla jasnego motywu */}
              <div className="absolute inset-0 bg-amber-200/50 blur-[80px] rounded-full opacity-60" />
              <img
                src={elektrykImg}
                alt="Elektryk Opole - Profesjonalne instalacje elektryczne"
                className="relative w-full h-auto object-cover rounded-3xl border border-gray-200 shadow-2xl"
              />
            </div>

          </div>
        </div>

        {/* SEKCJA SEO DLA GOOGLE */}
        <div className="max-w-4xl mx-auto px-6 mt-24">
          <article className="prose prose-lg prose-amber max-w-none text-gray-600">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Profesjonalne usługi elektryczne w Opolu i okolicach
            </h2>
            <p className="mb-6">
              Szukasz sprawdzonego i doświadczonego <strong>elektryka w Opolu</strong>? Dobrze trafiłeś. Specjalizuję się w kompleksowym wykonawstwie oraz modernizacji instalacji elektrycznych. Niezależnie od tego, czy budujesz wymarzony dom od podstaw, prowadzisz generalny remont mieszkania, czy otwierasz nowy lokal usługowy, zapewniam fachowe doradztwo techniczne i rzetelne wykonanie każdego zlecenia.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Wymiana i modernizacja starych instalacji
            </h3>
            <p className="mb-6">
              Przestarzałe, często jeszcze aluminiowe przewody to nierzadko ryzyko awarii, a nawet zagrożenie pożarowe. Przeprowadzam kompleksowe <strong>remonty instalacji elektrycznych</strong> z zachowaniem najwyższych standardów bezpieczeństwa. Wymieniam stare okablowanie, montuję nowoczesne rozdzielnice i dbam o odpowiednie zabezpieczenia, które sprostają wymaganiom dzisiejszych urządzeń AGD i RTV. Twoje bezpieczeństwo jest priorytetem.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Dlaczego warto wybrać moje usługi?
            </h3>
            <p className="mb-6">
              Wybór odpowiedniego fachowca to gwarancja spokoju na lata. Stawiam na terminowość, wyjątkową dbałość o detale i estetykę wykonania (nawet tam, gdzie kable znikną pod tynkiem). Przed rozpoczęciem prac oferuję darmową wycenę na terenie Opola. Doradzam w zakresie optymalnego rozmieszczenia gniazdek, włączników światła oraz oświetlenia, tak aby instalacja była maksymalnie funkcjonalna i ergonomiczna na co dzień.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Masz awarię elektryczną?
            </h3>
            <p>
              Brak zasilania w połowie domu? Wybijające bezpieczniki? Szybka i trafna diagnoza problemu pozwala zminimalizować stres i koszty. Oferuję sprawną lokalizację usterek i usuwanie awarii elektrycznych. Działam sprawnie, używając profesjonalnych narzędzi, co pozwala błyskawicznie przywrócić sprawność domowej sieci.
            </p>
          </article>
        </div>

      </div>
    </>
  );
}