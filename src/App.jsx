import { useEffect, useState } from "react";
import BreakingNews from "./components/BreakingNews";
import HeroSection from "./components/HeroSection";
import LatestNews from "./components/LatestNews";
import Navbar from "./components/Navbar";
import NewsModal from "./components/NewsModal";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNews, setSelectedNews] = useState(null);
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchNews() {
      try {
        const apiKey = import.meta.env.VITE_GUARDIAN_API_KEY;
        const res = await fetch(
          `https://content.guardianapis.com/search?order-by=newest&page-size=20&show-fields=thumbnail,trailText,bodyText&show-elements=image&api-key=${apiKey}`,
        );

        if (!res.ok) throw new Error("Data could not be founded");
        const data = await res.json();

        const formattedNews = data.response.results
          .filter((item) => item.fields?.thumbnail)
          .map((item, index) => {
            // Yüksek çözünürlüklü görseli bul, yoksa thumbnail'e düş
            const mainImageElement = item.elements?.find(
              (el) => el.relation === "main" && el.type === "image",
            );
            const hdAsset =
              mainImageElement?.assets?.find(
                (asset) => Number(asset.typeData?.width) >= 1000,
              ) || mainImageElement?.assets?.[0];

            return {
              id: item.id,
              title: item.webTitle,
              category: item.sectionName,
              publishedAt: new Date(
                item.webPublicationDate,
              ).toLocaleDateString(),
              imageUrl: hdAsset?.file || item.fields.thumbnail,
              summary: item.fields.bodyText,
              isFeatured: index < 4,
            };
          });

        setNews(formattedNews);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchNews();
  }, []);

  const featuredNews = news.filter((news) => news.isFeatured);
  const latestNews = news.filter((news) => !news.isFeatured);

  const categories = [
    "All",
    ...new Set(latestNews.map((news) => news.category).slice(0, 8)),
  ];

  const filteredNews =
    selectedCategory === "All"
      ? latestNews
      : latestNews.filter((news) => news.category === selectedCategory);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100">
      <Navbar />

      {isLoading && (
        <div className="flex items-center justify-center py-32">
          <div className="w-10 h-10 border-4 border-slate-700 border-t-red-600 rounded-full animate-spin"></div>
        </div>
      )}

      {error && (
        <div className="max-w-xl mx-auto mt-16 p-6 bg-red-950/40 border border-red-800 rounded-xl text-center text-red-300">
          <p className="font-semibold">Haberler yüklenirken bir hata oluştu:</p>
          <p className="text-sm mt-1 text-red-400">{error}</p>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <HeroSection
            newsApi={featuredNews}
            setSelectedNews={setSelectedNews}
          />
          <LatestNews
            newsApi={filteredNews}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setSelectedNews={setSelectedNews}
          />
        </>
      )}

      {selectedNews && (
        <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
      )}
    </div>
  );
}

export default App;
