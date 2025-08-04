import { TrendingUp, Users, BarChart3, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { mockMetrics } from "@/lib/mock-data";

const metrics = [
  {
    title: "Total Revenue",
    value: `$${mockMetrics.revenue.toLocaleString()}`,
    change: `+${mockMetrics.revenueGrowth}%`,
    icon: DollarSign,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    testId: "metric-revenue"
  },
  {
    title: "Active Users",
    value: mockMetrics.users.toLocaleString(),
    change: `+${mockMetrics.usersGrowth}%`,
    icon: Users,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    testId: "metric-users"
  },
  {
    title: "Conversions",
    value: mockMetrics.conversions.toLocaleString(),
    change: `+${mockMetrics.conversionsGrowth}%`,
    icon: BarChart3,
    color: "from-pink-500 to-pink-600", 
    bgColor: "bg-pink-50 dark:bg-pink-900/20",
    testId: "metric-conversions"
  },
  {
    title: "Growth Rate",
    value: `${mockMetrics.growthRate}%`,
    change: `+${mockMetrics.growthRateChange}%`,
    icon: TrendingUp,
    color: "from-blue-400 to-pink-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-pink-50 dark:from-blue-900/20 dark:to-pink-900/20",
    testId: "metric-growth"
  },
];

export function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <Card 
          key={metric.title} 
          className={`glass-card hover:glass-intense transition-all duration-500 animate-bounce-in group hover:scale-105 hover:shadow-2xl relative overflow-hidden texture-noise interactive card-stack stagger-${index + 1}`}
          data-testid={metric.testId}
        >
          {/* Enhanced gradient overlay with shimmer */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none animate-shimmer" />
          
          {/* Multiple floating background elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full filter blur-xl group-hover:scale-150 transition-transform duration-700 animate-float" />
          <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-tr from-emerald-400/5 to-cyan-400/5 rounded-full filter blur-lg animate-float" style={{ animationDelay: '3s' }} />
          
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                  {metric.title}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 dark:from-white dark:via-gray-100 dark:to-gray-200 bg-clip-text text-transparent mt-3">
                  {metric.value}
                </p>
                <div className="flex items-center mt-3">
                  <div className="flex items-center bg-emerald-100/50 dark:bg-emerald-900/30 backdrop-blur-sm rounded-full px-2 py-1">
                    <TrendingUp className="h-3 w-3 text-emerald-600 dark:text-emerald-400 mr-1" />
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {metric.change}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 font-medium">
                    vs last month
                  </span>
                </div>
              </div>
              <div className="relative">
                <div className={`w-14 h-14 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500 relative overflow-hidden animate-pulse-glow btn-hover-glow`}>
                  {/* Enhanced icon glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-xl animate-shimmer" />
                  <metric.icon className="h-7 w-7 text-white relative z-10 animate-wave group-hover:animate-bounce" />
                </div>
                {/* Pulsing ring effect */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-current group-hover:animate-ping opacity-75" style={{ borderColor: `hsl(${metric.color.split('to-')[1].split('-')[1]}-500)` }} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
