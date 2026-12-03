import { useState } from "react";

function HeroSection({ newsApi, setSelectedNews }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!newsApi || newsApi.length === 0) return null;
  const mainNews = newsApi[currentIndex];
  const sideNews = newsApi.slice(1, 4);

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex(currentIndex === newsApi.length - 1 ? 0 : currentIndex + 1);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex(currentIndex === 0 ? newsApi.length - 1 : currentIndex - 1);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article
          onClick={() => setSelectedNews(mainNews)}
          className="relative h-[440px] rounded-xl overflow-hidden group cursor-pointer lg:col-span-8"
        >
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={mainNews.imageUrl}
            alt={mainNews.title}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

          {/* Sağ Üst Kontrol Okları */}
          <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous news"
              className="w-10 h-10 rounded-full bg-slate-950/70 hover:bg-red-600 backdrop-blur-md border border-white/15 text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={handleNext}
              aria-label="Next news"
              className="w-10 h-10 rounded-full bg-slate-950/70 hover:bg-red-600 backdrop-blur-md border border-white/15 text-slate-100 flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="absolute bottom-0 left-0 z-10 p-6 md:p-8">
            <span className="bg-red-600 text-white text-xs font-bold uppercase px-2.5 py-1 rounded">
              {mainNews.category}
            </span>
            <h1 className="font-editorial text-2xl md:text-4xl font-bold text-white mt-3 leading-tight">
              {mainNews.title}
            </h1>
            <p className="text-slate-300 text-sm line-clamp-2 mt-2">
              {mainNews.summary}
            </p>
          </div>
        </article>

        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          {sideNews.map((sideNew) => (
            <article
              key={sideNew.id}
              onClick={() => setSelectedNews(sideNew)}
              className="flex items-center justify-between gap-4 bg-slate-900 border border-slate-800 hover:border-slate-700 p-4 rounded-xl cursor-pointer transition-colors"
            >
              <div>
                <span className="text-xs font-bold text-red-500 uppercase">
                  {sideNew.category}
                </span>
                <h3 className="text-sm font-bold text-slate-100 line-clamp-2 mt-1">
                  {sideNew.title}
                </h3>
                <span className="text-xs text-slate-400 mt-2 block">
                  {sideNew.publishedAt}
                </span>
              </div>
              <img
                src={sideNew.imageUrl}
                alt={sideNew.title}
                className="w-24 h-20 object-cover rounded-lg shrink-0"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
