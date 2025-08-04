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
    <div className="min-h-screen flex bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 transition-all duration-500">
      <Sidebar />
      <main className="flex-1 overflow-hidden relative">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/30 to-violet-400/30 rounded-full filter blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-full filter blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-violet-400/10 to-pink-400/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: "4s" }} />
        </div>
        
        <Header />
        <div className="p-6 overflow-y-auto h-full relative z-10" data-testid="dashboard-content">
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
