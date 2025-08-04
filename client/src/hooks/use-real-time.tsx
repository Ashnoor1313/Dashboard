import { useState, useEffect } from "react";

interface RealtimeData {
  activeUsers: number;
  pageViews: number;
  conversions: number;
  bounceRate: number;
}

export function useRealTime() {
  const [data, setData] = useState<RealtimeData>({
    activeUsers: 247,
    pageViews: 1284,
    conversions: 23,
    bounceRate: 2.3,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 20 - 10),
        pageViews: prev.pageViews + Math.floor(Math.random() * 100 - 50),
        conversions: prev.conversions + Math.floor(Math.random() * 6 - 3),
        bounceRate: Math.max(0, prev.bounceRate + (Math.random() * 0.4 - 0.2)),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return data;
}
