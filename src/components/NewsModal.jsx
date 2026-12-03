import { useEffect } from "react";

function NewsModal({ news, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!news) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800/90 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)]"
      >
        {/* Üst HD Görsel Alanı ve Yumuşak Geçiş */}
        <div className="relative h-64 sm:h-[360px] w-full shrink-0 bg-slate-950">
          <img
            src={news.imageUrl}
            alt={news.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Görseli kart zeminine eriten alt gölge */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-red-600 backdrop-blur-md border border-white/15 text-slate-100 flex items-center justify-center text-base font-semibold cursor-pointer transition-all duration-200"
          >
            ✕
          </button>
        </div>

        {/* Kaydırılabilir Editoryal Haber İçeriği */}
        <div className="px-6 sm:px-10 pb-8 pt-2 -mt-6 relative z-10 flex flex-col gap-5 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700/80 [&::-webkit-scrollbar-thumb]:rounded-full">
          {/* Kategori Rozeti ve Tarih */}
          <div className="flex items-center gap-3">
            <span className="bg-red-600/15 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {news.category}
            </span>
            <span className="text-slate-600">•</span>
            <time className="text-xs sm:text-sm font-medium text-slate-400">
              {news.publishedAt}
            </time>
          </div>

          {/* Gazete Manşeti */}
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-slate-50 leading-tight tracking-tight">
            {news.title}
          </h2>

          <div className="h-px w-full bg-slate-800/80" />

          {/* Haber Metni */}
          <p className="text-slate-300 text-base sm:text-[17px] leading-8 font-normal whitespace-pre-line">
            {news.summary}
          </p>
        </div>
      </div>
    </div>
  );
}

export default NewsModal;
