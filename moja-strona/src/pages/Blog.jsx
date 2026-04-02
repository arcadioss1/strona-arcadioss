import React from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogPostsData";
import { Helmet } from "react-helmet-async";

export default function Blog() {
  return (
   <><Helmet>
        <title>Blog o Projektowaniu Stron i sklepów internetowych | Arcadioss.pl</title>
        <meta 
          name="description" 
          content="Baza wiedzy o tworzeniu nowoczesnych stron internetowych, WordPress, React oraz skutecznych strategiach SEO. Zobacz najnowsze wpisy i rozwijaj swój biznes online." 
        />
        <link rel="canonical" href="https://www.arcadioss.pl/blog" />
      </Helmet>
    <div className="min-h-screen bg-[#0a122b] text-white pt-32 pb-20 selection:bg-[#5846df]/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#5846df]/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[300px] h-[300px] rounded-full bg-[#3b82f6]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Sekcji */}
        <div className="text-center mb-20">
          <span className="text-[#5846df] font-bold tracking-widest uppercase text-sm block mb-4">
            Baza Wiedzy
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Blog & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5846df] to-[#3b82f6]">Nowe wpisy</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Dzielimy się wiedzą o **tworzeniu stron internetowych**, marketingu i UX, 
            aby pomóc Ci zrozumieć, jak technologia może pracować na Twój sukces.
          </p>
        </div>

        {/* Grid Wpisów */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post) => (
            <Link
              to={`/blog/${post.slug}`}
              key={post.id}
              className="group flex flex-col bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-[#5846df]/50 transition-all duration-500 hover:-translate-y-2 text-white no-underline"
            >
              {/* Obrazek wpisu */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#5846df] text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-tighter">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Treść wpisu */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium uppercase tracking-widest">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                  <span>{post.readTime} czytania</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#8b7df0] transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-1">
                  {post.excerpt}
                </p>
                <span className="flex items-center gap-2 text-white font-bold group/btn">
                  Czytaj więcej 
                  <span className="group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter / CTA SEO Section */}
     
      </div>

      {/* Footer SEO Text */}
    
    </div>
    </>
  );
}