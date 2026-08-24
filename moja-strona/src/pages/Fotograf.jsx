import React from "react";
import { Helmet } from "react-helmet-async";
import fotograf from "../assets/fotograf/fotograf.jpg";

export default function Fotograf() {
  const phoneNumber = "603 959 280";
  const phoneLink = "+48603959280";

  return (
    <>
      <Helmet>
        <title>Fotograf Opole - Fotografia Produktowa, Ślubna, Chrzty i Portrety</title>
        <meta 
          name="description" 
          content="Profesjonalny fotograf w Opolu. Oferuję fotografię weselną, zdjęcia z chrztu, profesjonalne portrety oraz fotografię produktową. Zadzwoń i zarezerwuj termin: 603 959 280." 
        />
      </Helmet>

      {/* Jasne, minimalistyczne tło idealne dla branży kreatywnej */}
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
        
        {/* SEKCJA HERO */}
        <div className="pt-12 md:pt-20 px-6 max-w-7xl mx-auto space-y-12 md:space-y-16">
          
          {/* RZĄD 1: NAGŁÓWEK */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
              Profesjonalny <span className="text-indigo-600">Fotograf</span> w Opolu i okolicach.
            </h1>
            <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-gray-600 tracking-tight">
              Zatrzymuję ważne chwile i tworzę estetyczne, ponadczasowe kadry
            </h2>
          </div>

          {/* RZĄD 2: DWIE KOLUMNY - Zmienione proporcje (tekst 1fr, obraz 1.5fr) */}
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] items-center">
            
            {/* LEWA KOLUMNA: BULLET POINTY + KONTAKT */}
            <div className="order-2 lg:order-1 space-y-10 bg-white p-8 md:p-10 rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50">
              
              <div className="space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed font-medium">
                  Zajmuję się kompleksową obsługą fotograficzną klientów indywidualnych i biznesowych. Sprawdź, w czym mogę Ci pomóc:
                </p>
                <div className="space-y-5">
                  {[
                    "Fotografia produktowa i reklamowa",
                    "Fotografia weselna i ślubna",
                    "Reportaże (chrzty, komunie, eventy)",
                    "Profesjonalne sesje portretowe i wizerunkowe",
                    "Wysokiej klasy sprzęt pełnoklatkowy i oświetlenie"
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="flex-shrink-0 size-7 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 text-xl font-bold mt-1">✓</span>
                      <p className="text-lg text-gray-700 font-medium">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sekcja Kontaktowa */}
              <div className="space-y-6 border-t border-gray-100 pt-8 text-center md:text-left">
                <p className="text-gray-500 text-lg">
                  Zapytaj o wolny termin lub wyceń sesję.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <a
                    href={`tel:${phoneLink}`}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-full font-extrabold text-2xl hover:bg-indigo-700 transition-all transform active:scale-[0.97] shadow-lg shadow-indigo-600/30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {phoneNumber}
                  </a>
                </div>
              </div>
            </div>

            {/* PRAWA KOLUMNA: ZDJĘCIE - Teraz zajmuje więcej miejsca */}
            <div className="order-1 lg:order-2 self-center transform transition-all duration-700 hover:scale-[1.02] relative w-full">
              {/* Delikatna poświata dostosowana do koloru indygo */}
              <div className="absolute inset-0 bg-indigo-200/50 blur-[80px] rounded-full opacity-60" />
              <img
                src={fotograf}
                alt="Fotograf Opole - Fotografia produktowa, ślubna i portretowa"
                className="relative w-full max-h-[800px] object-cover rounded-3xl border border-gray-200 shadow-2xl"
              />
            </div>

          </div>
        </div>

        {/* SEKCJA SEO DLA GOOGLE */}
        <div className="max-w-4xl mx-auto px-6 mt-24">
          <article className="prose prose-lg prose-indigo max-w-none text-gray-600">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Profesjonalny fotograf w Opolu – Zdjęcia, które opowiadają Twoją historię
            </h2>
            <p className="mb-6">
              Szukasz rzetelnego i kreatywnego <strong>fotografa w Opolu</strong> lub okolicach? Dobra fotografia to sztuka obserwacji i łapania odpowiednich momentów, ale też ogromna wiedza techniczna. Świadczę szeroki zakres usług fotograficznych, podchodząc do każdego zlecenia z maksymalnym zaangażowaniem. Moim celem jest dostarczenie kadrów, do których będziesz wracać z uśmiechem lub które skutecznie podniosą sprzedaż w Twoim biznesie.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Fotografia okolicznościowa: Wesela, Chrzty i Reportaże
            </h3>
            <p className="mb-6">
              Najważniejsze dni w życiu wymagają odpowiedniej oprawy. Jako doświadczony <strong>fotograf na wesele i chrzest</strong>, stawiam na naturalny reportaż. Dbam o to, aby uchwycić prawdziwe emocje, uśmiechy i wzruszenia, nie reżyserując każdej chwili. W mojej pracy wykorzystuję zaawansowany sprzęt pełnoklatkowy oraz niezwykle jasne obiektywy z najwyższych serii, co pozwala mi na dyskretną pracę i uzyskanie doskonałej jakości obrazu, pięknego rozmycia tła i czystych kadrów nawet w trudnych, ciemnych warunkach kościelnych czy na salach weselnych.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Fotografia produktowa i portretowa
            </h3>
            <p className="mb-6">
              Dla klientów biznesowych z Opola i całej Polski realizuję profesjonalną <strong>fotografię produktową</strong>. W dobie e-commerce to właśnie zdjęcie sprzedaje produkt. Tworzę ostre, świetnie doświetlone zdjęcia typu packshot oraz kreatywne aranżacje produktów do social mediów. Do sesji produktowych wykorzystuję wysokiej klasy modyfikatory oraz oświetlenie studyjne, co gwarantuje idealne odwzorowanie kolorów i faktur. Oferuję również sesje portretowe i wizerunkowe, które pomogą zbudować Twoją markę osobistą w sieci.
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
              Dlaczego warto mi zaufać?
            </h3>
            <p>
              Przede wszystkim stawiam na jakość, terminowość i luźną, bezstresową atmosferę podczas sesji. Do każdego klienta podchodzę indywidualnie – przed sesją ustalamy wszystkie detale, aby efekt końcowy w 100% odpowiadał Twoim oczekiwaniom. Zapraszam do kontaktu w celu rezerwacji terminu lub darmowej wyceny Twojego projektu fotograficznego.
            </p>
          </article>
        </div>

      </div>
    </>
  );
}