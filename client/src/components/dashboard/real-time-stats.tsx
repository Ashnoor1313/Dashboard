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
    <Card className="lg:col-span-2 glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden texture-noise animate-bounce-in card-stack interactive" data-testid="realtime-stats">
      {/* Enhanced animated background elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-emerald-400/10 to-cyan-400/10 rounded-full filter blur-2xl animate-float animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-400/10 to-violet-400/10 rounded-full filter blur-2xl animate-float animate-shimmer" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-pink-400/5 to-purple-400/5 rounded-full filter blur-lg animate-float" style={{ animationDelay: "1.5s" }} />
      
      <CardHeader className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Real-time Activity
            </CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Live user interactions</p>
          </div>
          <div className="flex items-center space-x-2 glass-card rounded-full px-3 py-1 bg-emerald-500/10 border-emerald-300/30">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse-gentle shadow-lg shadow-emerald-500/50" />
            <span className="text-sm text-emerald-700 dark:text-emerald-300 font-semibold">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="text-center glass-card rounded-xl p-4 hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 group/stat interactive texture-noise animate-bounce-in card-stack btn-hover-glow" data-testid="realtime-active-users">
            <div className="relative">
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent group-hover/stat:scale-110 transition-transform duration-300 animate-wave">
                {realtimeData.activeUsers}
              </p>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-violet-400/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity blur-xl animate-shimmer" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mt-2">Active Users</p>
          </div>
          <div className="text-center glass-card rounded-xl p-4 hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 group/stat interactive texture-noise animate-bounce-in card-stack btn-hover-glow stagger-2" data-testid="realtime-page-views">
            <div className="relative">
              <p className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent group-hover/stat:scale-110 transition-transform duration-300 animate-pulse-glow">
                {realtimeData.pageViews.toLocaleString()}
              </p>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-blue-400/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity blur-xl animate-shimmer" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mt-2">Page Views</p>
          </div>
          <div className="text-center glass-card rounded-xl p-4 hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 group/stat interactive texture-noise animate-bounce-in card-stack btn-hover-glow stagger-3" data-testid="realtime-conversions">
            <div className="relative">
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-pink-600 bg-clip-text text-transparent group-hover/stat:scale-110 transition-transform duration-300">
                {realtimeData.conversions}
              </p>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-pink-400/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity blur-xl" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mt-2">Conversions</p>
          </div>
          <div className="text-center glass-card rounded-xl p-4 hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 group/stat interactive texture-noise animate-bounce-in card-stack btn-hover-glow stagger-4" data-testid="realtime-bounce-rate">
            <div className="relative">
              <p className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-blue-400 bg-clip-text text-transparent group-hover/stat:scale-110 transition-transform duration-300">
                {realtimeData.bounceRate.toFixed(1)}%
              </p>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-blue-400/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity blur-xl" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mt-2">Bounce Rate</p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-3">Recent Activity</h4>
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 glass-card rounded-xl hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 group/activity"
              data-testid={`activity-${activity.type}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 ${activity.color} rounded-full shadow-lg group-hover/activity:scale-125 transition-transform duration-300`} />
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover/activity:text-gray-900 dark:group-hover/activity:text-white transition-colors">
                  {activity.message}
                </span>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium glass-card rounded-full px-2 py-1">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
