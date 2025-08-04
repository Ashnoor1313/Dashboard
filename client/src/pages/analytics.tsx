import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";
import { TrendingUp, Users, Target, DollarSign, Download, Filter } from "lucide-react";

const analyticsData = [
  { month: "Jan", impressions: 45000, clicks: 2800, conversions: 340, revenue: 12400 },
  { month: "Feb", impressions: 52000, clicks: 3200, conversions: 420, revenue: 15800 },
  { month: "Mar", impressions: 48000, clicks: 2900, conversions: 380, revenue: 14200 },
  { month: "Apr", impressions: 61000, clicks: 3800, conversions: 520, revenue: 19600 },
  { month: "May", impressions: 58000, clicks: 3600, conversions: 480, revenue: 18400 },
  { month: "Jun", impressions: 67000, clicks: 4200, conversions: 610, revenue: 23800 },
];

const channelPerformance = [
  { channel: "Google Ads", traffic: 35000, conversions: 280, ctr: 3.2, cpc: 1.45 },
  { channel: "Facebook", traffic: 28000, conversions: 190, ctr: 2.8, cpc: 1.82 },
  { channel: "LinkedIn", traffic: 12000, conversions: 95, ctr: 4.1, cpc: 2.95 },
  { channel: "Twitter", traffic: 8500, conversions: 45, ctr: 2.1, cpc: 1.28 },
];

export default function Analytics() {
  return (
    <div className="p-6 space-y-6" data-testid="analytics-content">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
            Advanced Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-300 font-medium mt-1">
            Deep dive into your marketing performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="glass-card rounded-lg p-1">
            <Select defaultValue="30days">
              <SelectTrigger className="w-40 border-0 bg-transparent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-card">
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white border-0 hover:shadow-lg">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Impressions", value: "2.1M", change: "+12.5%", icon: TrendingUp, color: "from-blue-500 to-blue-600" },
          { title: "Click-through Rate", value: "3.4%", change: "+0.8%", icon: Target, color: "from-emerald-500 to-emerald-600" },
          { title: "Cost per Click", value: "$1.82", change: "-5.2%", icon: DollarSign, color: "from-amber-500 to-amber-600" },
          { title: "Active Campaigns", value: "24", change: "+3", icon: Users, color: "from-violet-500 to-violet-600" },
        ].map((metric, index) => (
          <Card key={metric.title} className="glass-card hover:glass-intense transition-all duration-300 group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    {metric.title}
                  </p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mt-2">
                    {metric.value}
                  </p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                    {metric.change} vs last period
                  </p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <metric.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trends */}
        <Card className="glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full filter blur-2xl" />
          <CardHeader className="relative z-10">
            <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Revenue & Conversions Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="h-80 glass-card rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }} />
                  <Area type="monotone" dataKey="revenue" stackId="1" stroke="hsl(217, 91%, 60%)" fill="url(#revenueGradient)" />
                  <Area type="monotone" dataKey="conversions" stackId="2" stroke="hsl(160, 84%, 39%)" fill="url(#conversionsGradient)" />
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="conversionsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Channel Performance */}
        <Card className="glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-400/10 to-cyan-400/10 rounded-full filter blur-2xl" />
          <CardHeader className="relative z-10">
            <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Channel Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-4">
              {channelPerformance.map((channel, index) => (
                <div key={channel.channel} className="glass-card rounded-lg p-4 hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{channel.channel}</span>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {channel.traffic.toLocaleString()} visits
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Conversions</span>
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{channel.conversions}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">CTR</span>
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{channel.ctr}%</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">CPC</span>
                      <p className="font-semibold text-gray-800 dark:text-gray-200">${channel.cpc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics Table */}
      <Card className="glass-card hover:glass-intense transition-all duration-500">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Monthly Performance Breakdown
            </CardTitle>
            <Button variant="outline" className="glass-card border-white/20">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="glass-card rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-white/10">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Month</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Impressions</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Clicks</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Conversions</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.map((row, index) => (
                    <tr key={row.month} className="border-b border-white/5 hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-medium text-gray-800 dark:text-gray-200">{row.month}</td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{row.impressions.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{row.clicks.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{row.conversions}</td>
                      <td className="py-3 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                        ${row.revenue.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}