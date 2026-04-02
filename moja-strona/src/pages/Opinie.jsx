import React from "react";
import { Link } from "react-router-dom";
import { REVIEWS } from "../data/reviews.js"; // Import danych
import { Helmet } from "react-helmet-async";
export default function Opinie() {
  return (
    <>
    <Helmet>
        <title>Opinie Klientów | Realizacje i Referencje | Arcadioss.pl</title>
        <meta 
          name="description" 
          content="Poznaj opinie moich klientów o współpracy przy tworzeniu stron internetowych i sklepów. Zobacz, jak oceniana jest jakość, terminowość i skuteczność moich projektów." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/opinie" />
      </Helmet>
    <div className="max-w-6xl mx-auto px-6 py-20">
   
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-[#0a122b]">Opinie klientów</h1>
        <p className="mt-3 text-gray-600">Zobacz, co mówią nasi klienci o współpracy z nami.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r) => (
          <div key={r.id} className="p-6 bg-white shadow-lg rounded-lg transition-shadow duration-300 hover:shadow-[#5846df]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-bold text-lg text-[#0a122b]">{r.name}</p>
                <div className="text-yellow-400">{'★'.repeat(r.rating)}</div>
              </div>
            </div>
            <p className="text-gray-700">{r.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link to="/kontakt" className="inline-block bg-[#5846df] text-white py-3 px-6 rounded-full font-bold hover:scale-105 transition">
          Skontaktuj się z nami
        </Link>
      </div>
    </div>
    </>
  );
}
