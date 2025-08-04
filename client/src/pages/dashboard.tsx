import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MetricsGrid } from "@/components/dashboard/metrics-grid";
import { ChartsSection } from "@/components/dashboard/charts-section";
import { RealTimeStats } from "@/components/dashboard/real-time-stats";
import { CampaignsTable } from "@/components/dashboard/campaigns-table";
import { MetricCardSkeleton, ChartSkeleton } from "@/components/ui/loading-skeleton";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <Header />
          <div className="p-6 overflow-y-auto h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <MetricCardSkeleton key={i} />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <ChartSkeleton />
              <ChartSkeleton />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <ChartSkeleton />
              <div className="lg:col-span-2">
                <ChartSkeleton />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Header />
        <div className="p-6 overflow-y-auto h-full" data-testid="dashboard-content">
          <MetricsGrid />
          <ChartsSection />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <RealTimeStats />
          </div>
          <CampaignsTable />
        </div>
      </main>
    </div>
  );
}
