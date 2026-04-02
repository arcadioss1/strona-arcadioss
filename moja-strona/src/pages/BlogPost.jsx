import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/blogPostsData";
import { Helmet } from "react-helmet-async";
export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a122b] text-white pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Wpis nie znaleziony</h1>
          <button
            onClick={() => navigate("/blog")}
            className="bg-[#5846df] hover:bg-[#452ecf] text-white font-bold py-3 px-6 rounded-lg transition-all"
          >
            Wróć do bloga
          </button>
        </div>
      </div>
    );
  }

  return (<>
  
  <Helmet>
        <title>{post.title} | Blog Arcadioss.pl</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`https://www.arcadioss.pl/blog/${post.slug}`} />
      </Helmet>
    <div className="min-h-screen bg-[#0a122b] text-white pt-32 pb-20 selection:bg-[#5846df]/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#5846df]/5 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[300px] h-[300px] rounded-full bg-[#3b82f6]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-3 text-sm overflow-x-auto pb-2">
          <Link 
            to="/" 
            className="text-[#5846df] hover:text-[#8b7df0] transition-colors font-medium whitespace-nowrap"
          >
            Strona główna
          </Link>
          <span className="text-gray-500">/</span>
          <Link 
            to="/blog" 
            className="text-[#5846df] hover:text-[#8b7df0] transition-colors font-medium whitespace-nowrap"
          >
            Blog
          </Link>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400 whitespace-nowrap">{post.title}</span>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Back Button */}
            <button
              onClick={() => navigate("/blog")}
              className="mb-8 flex items-center gap-2 text-[#5846df] hover:text-[#8b7df0] transition-colors font-semibold"
            >
              <span>←</span> Powrót do bloga
            </button>

            {/* Featured Image */}
            <div className="mb-8 rounded-3xl overflow-hidden md:h-96 h-64 border border-white/10 bg-white/5 flex items-center justify-center">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Article Metadata */}
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-6 font-medium uppercase tracking-widest">
              <span className="bg-[#5846df] text-white px-4 py-2 rounded-full uppercase text-xs">
                {post.category}
              </span>
              <span>{post.date}</span>
              <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
              <span>{post.readTime} czytania</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
              {post.title}
            </h1>

            {/* Content */}
            <article className="prose prose-invert max-w-none mb-12">
              <div
                className="text-gray-300 leading-relaxed space-y-8"
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .replace(/<h2>/g, '<h2 class="text-4xl lg:text-5xl font-extrabold mt-16 mb-8 text-white pt-8 border-t border-white/10">')
                    .replace(/<h3>/g, '<h3 class="text-2xl lg:text-3xl font-bold mt-10 mb-6 text-white flex items-center gap-3"><span class="w-1 h-8 bg-gradient-to-b from-[#5846df] to-[#3b82f6] rounded-full"></span>')
                    .replace(/<\/h3>/g, '</h3>')
                    .replace(/<p>/g, '<p class="text-base lg:text-lg leading-relaxed mb-6 text-gray-200">')
                    .replace(/<blockquote>/g, '<blockquote class="border-l-4 border-[#5846df] pl-6 py-4 my-8 bg-gradient-to-r from-[#5846df]/10 to-[#3b82f6]/5 italic text-gray-100 rounded-r-lg font-semibold">')
                    .replace(/<\/blockquote>/g, '</blockquote>')
                    .replace(/<ul>/g, '<ul class="space-y-4 mb-8 pl-2">')
                    .replace(/<\/ul>/g, '</ul>')
                    .replace(/<ol>/g, '<ol class="space-y-4 mb-8 list-decimal list-inside">')
                    .replace(/<\/ol>/g, '</ol>')
                    .replace(/<li>/g, '<li class="text-base lg:text-lg flex items-start gap-4 list-none"><span class="text-[#5846df] font-bold text-xl flex-shrink-0">▸</span><span>')
                    .replace(/<\/li>/g, '</span></li>')
                    .replace(/<strong>/g, '<strong class="font-bold text-white">')
                    // DODANA LINIA DLA LINKÓW:
                    .replace(/<a /g, '<a class="text-[#5846df] hover:text-[#8b7df0] transition-colors font-medium underline" ')
                }}
              />
            </article>

            {/* CTA Section */}
            <div className="relative mt-20">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#5846df] to-[#3b82f6] rounded-[3rem] blur opacity-20"></div>
              <div className="relative bg-[#121a44]/80 backdrop-blur-xl border border-white/10 p-8 lg:p-12 rounded-[3rem] text-center">
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                  Masz jakieś pytania?
                </h3>
                <p className="text-gray-400 mb-6">
                  Skontaktuj się ze mną i sprawdzę, jak mogę Ci pomóc
                </p>
                <button
                  onClick={() => navigate("/kontakt")}
                  className="bg-[#5846df] hover:bg-[#452ecf] text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-[#5846df]/20"
                >
                  Zarezerwuj konsultację
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - Other Posts */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-1 h-8 bg-gradient-to-b from-[#5846df] to-[#3b82f6] rounded-full"></span>
                  Inne wpisy
                </h3>
                <div className="space-y-4">
                  {BLOG_POSTS.filter(p => p.id !== post.id).map(relatedPost => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="group block bg-white/[0.02] border border-white/10 rounded-2xl p-4 hover:border-[#5846df]/50 transition-all hover:bg-white/[0.04]"
                    >
                      <h4 className="text-sm font-bold group-hover:text-[#8b7df0] transition-colors mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="px-2 py-1 bg-[#5846df]/20 rounded text-[#b8a3ff]">{relatedPost.category}</span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA in Sidebar */}
              <div className="bg-gradient-to-br from-[#5846df]/20 to-[#3b82f6]/20 border border-[#5846df]/30 rounded-2xl p-5">
                <h4 className="font-bold mb-2 text-sm">Chcesz konsultacji?</h4>
                <p className="text-xs text-gray-300 mb-4">Skontaktuj się ze mną i omów Twoją strategię SEO.</p>
                <button
                  onClick={() => navigate("/kontakt")}
                  className="w-full bg-[#5846df] hover:bg-[#452ecf] text-white font-bold py-2 px-4 rounded-lg transition-all text-sm"
                >
                  Napisz do mnie
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}