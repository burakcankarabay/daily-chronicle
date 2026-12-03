function LatestNews({
  newsApi,
  selectedCategory,
  setSelectedCategory,
  categories,
  setSelectedNews,
}) {
  if (!newsApi || newsApi.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 mt-12 pb-16">
      {/* Bölüm Başlığı ve Tek Satır Kategori Filtreleri */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="w-1.5 h-6 bg-red-600 rounded-sm"></span>
          <h2 className="text-xl font-bold text-slate-100 tracking-wider whitespace-nowrap">
            LATEST NEWS
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full border shrink-0 cursor-pointer transition-all ${
                selectedCategory === category
                  ? "bg-red-600 border-red-600 text-white shadow-sm shadow-red-600/30"
                  : "bg-slate-900/90 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-100"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Sütunlu Haber Izgarası */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsApi.map((news) => (
          <article
            onClick={() => setSelectedNews(news)}
            key={news.id}
            className="flex flex-col bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl overflow-hidden cursor-pointer transition-colors group"
          >
            {/* Üst Görsel */}
            <div className="h-48 overflow-hidden">
              <img
                src={news.imageUrl}
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Alt Metin Alanı */}
            <div className="p-5 flex flex-col flex-1">
              <span className="text-xs font-bold text-red-500 uppercase">
                {news.category}
              </span>
              <h3 className="text-lg font-bold text-slate-100 mt-2 line-clamp-2">
                {news.title}
              </h3>
              <p className="text-sm text-slate-400 mt-2 line-clamp-3">
                {news.summary}
              </p>
              <span className="text-xs text-slate-500 mt-auto pt-4">
                {news.publishedAt}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LatestNews;
