import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRealTime } from "@/hooks/use-real-time";

export function RealTimeStats() {
  const realtimeData = useRealTime();

  const activities = [
    {
      type: "conversion",
      message: "New conversion from Google Ads",
      time: "2 min ago",
      color: "bg-emerald-500",
    },
    {
      type: "traffic",
      message: "High traffic spike detected",
      time: "5 min ago",
      color: "bg-blue-500",
    },
  ];

  return (
    <Card className="lg:col-span-2" data-testid="realtime-stats">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Real-time Activity</CardTitle>
            <p className="text-sm text-gray-500 dark:text-gray-400">Live user interactions</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-gentle" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="text-center" data-testid="realtime-active-users">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {realtimeData.activeUsers}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Active Users</p>
          </div>
          <div className="text-center" data-testid="realtime-page-views">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {realtimeData.pageViews.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Page Views</p>
          </div>
          <div className="text-center" data-testid="realtime-conversions">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {realtimeData.conversions}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Conversions</p>
          </div>
          <div className="text-center" data-testid="realtime-bounce-rate">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {realtimeData.bounceRate.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Bounce Rate</p>
          </div>
        </div>

        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg"
              data-testid={`activity-${activity.type}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 ${activity.color} rounded-full`} />
                <span className="text-sm text-gray-900 dark:text-white">
                  {activity.message}
                </span>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
