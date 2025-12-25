
import { SEOMetrics } from "../types";

// In a real app, these would call your Firebase Cloud Functions endpoints
export const fetchSEOMetrics = async (days: number): Promise<SEOMetrics> => {
  // Simulating API latency and caching logic
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        clicks: 12500,
        impressions: 450000,
        ctr: 2.7,
        avgPosition: 12.4,
        organicSessions: 8400,
        conversions: 142,
        // Fixed: Ensure history items contain the 'value' property as required by SEOMetrics interface
        history: Array.from({ length: days }).map((_, i) => {
          const clicks = Math.floor(Math.random() * 500) + 200;
          return {
            date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('fa-IR'),
            clicks: clicks,
            value: clicks, // Mapping clicks to value for chart visualization
            impressions: Math.floor(Math.random() * 20000) + 10000,
            sessions: Math.floor(Math.random() * 400) + 150,
          };
        }),
        topQueries: [
          { query: "مرکز سلامت نگین آزادی", clicks: 1200, impressions: 5000, ctr: 24 },
          { query: "بهترین کلینیک غرب تهران", clicks: 850, impressions: 12000, ctr: 7.1 },
          { query: "دکتر متخصص داخلی", clicks: 420, impressions: 15000, ctr: 2.8 },
          { query: "نوبت دهی آنلاین نگین آزادی", clicks: 310, impressions: 2000, ctr: 15.5 },
        ],
        topPages: [
          { page: "/", clicks: 5000, impressions: 120000 },
          { page: "/services/internal", clicks: 1200, impressions: 45000 },
          { page: "/blog/health-tips", clicks: 800, impressions: 32000 },
        ],
        cwv: {
          lcp: 1.8,
          inp: 120,
          cls: 0.05,
        }
      });
    }, 800);
  });
};
