import React from 'react'

const Regulamin = () => {
  return (
   <div className="w-full min-h-screen bg-[#0a122b] text-white px-6 sm:px-12 lg:px-24 py-20">
      <h1 className="text-4xl sm:text-5xl font-bold mb-10 text-center">
        Regulamin
      </h1>

      <section className="max-w-4xl mx-auto space-y-6">
        <p className="text-gray-300">
          Niniejszy regulamin określa zasady korzystania ze strony internetowej oraz świadczenia usług oferowanych przez [Twoja Firma]. Prosimy o dokładne zapoznanie się z jego treścią.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">1. Definicje</h2>
        <p className="text-gray-300">
          Strona – strona internetowa [adres strony], Usługodawca – [Twoja Firma], Użytkownik – każda osoba korzystająca ze strony lub usług.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">2. Korzystanie ze strony</h2>
        <p className="text-gray-300">
          Użytkownik zobowiązuje się do korzystania ze strony zgodnie z prawem, dobrymi obyczajami oraz postanowieniami niniejszego regulaminu.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Usługi</h2>
        <p className="text-gray-300">
          [Twoja Firma] świadczy usługi marketingowe w zakresie doradztwa, kampanii reklamowych i działań promocyjnych zgodnie z indywidualną umową z klientem.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Odpowiedzialność</h2>
        <p className="text-gray-300">
          Usługodawca nie ponosi odpowiedzialności za szkody wynikłe z niewłaściwego korzystania ze strony lub usług przez Użytkownika, w tym za utratę danych.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Pliki cookies</h2>
        <p className="text-gray-300">
          Strona korzysta z plików cookies w celu analizy ruchu i poprawy jakości usług. Użytkownik może zarządzać cookies w ustawieniach przeglądarki.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">6. Zmiany regulaminu</h2>
        <p className="text-gray-300">
          Zastrzegamy sobie prawo do zmiany regulaminu. Każda zmiana będzie publikowana na tej stronie, a korzystanie ze strony po wprowadzeniu zmian oznacza akceptację nowych zasad.
        </p>

        <p className="text-gray-400 mt-10 text-center text-sm">
          Data ostatniej aktualizacji: 16 lutego 2026
        </p>
      </section>
    </div>

  )
}

export default Regulamin
