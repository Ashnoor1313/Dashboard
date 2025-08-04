import { TrendingUp, Users, BarChart3, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { mockMetrics } from "@/lib/mock-data";

const metrics = [
  {
    title: "Total Revenue",
    value: `$${mockMetrics.revenue.toLocaleString()}`,
    change: `+${mockMetrics.revenueGrowth}%`,
    icon: DollarSign,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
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
    color: "from-violet-500 to-violet-600",
    bgColor: "bg-violet-50 dark:bg-violet-900/20",
    testId: "metric-conversions"
  },
  {
    title: "Growth Rate",
    value: `${mockMetrics.growthRate}%`,
    change: `+${mockMetrics.growthRateChange}%`,
    icon: TrendingUp,
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    testId: "metric-growth"
  },
];

export function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric) => (
        <Card 
          key={metric.title} 
          className="hover:shadow-md transition-all duration-300 animate-slide-up"
          data-testid={metric.testId}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {metric.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                  {metric.value}
                </p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />
                  <span className="text-sm font-medium text-emerald-500">
                    {metric.change}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                    vs last month
                  </span>
                </div>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center`}>
                <metric.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
