import { useState, useEffect } from "react";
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
      <div className="p-6">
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
    );
  }

  return (
    <div className="p-6 texture-noise animate-fade-in" data-testid="dashboard-content">
      {/* Dashboard Hero Section */}
      <div className="mb-8 animate-slide-up">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-800 dark:from-white dark:via-blue-200 dark:to-violet-200 bg-clip-text text-transparent mb-2 animate-shimmer">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
          Track your marketing performance in real-time
        </p>
      </div>

      <MetricsGrid />
      <ChartsSection />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <RealTimeStats />
      </div>
      <CampaignsTable />
    </div>
  );
}
