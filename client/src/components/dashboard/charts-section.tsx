import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { mockChartData } from "@/lib/mock-data";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(330, 81%, 60%)", "hsl(280, 87%, 65%)", "hsl(195, 85%, 55%)"];

const revenueData = mockChartData.revenue.labels.map((label, index) => ({
  month: label,
  revenue: mockChartData.revenue.data[index],
}));

const channelData = mockChartData.channels.labels.map((label, index) => ({
  channel: label,
  traffic: mockChartData.channels.data[index],
}));

const conversionData = mockChartData.conversions.labels.map((label, index) => ({
  name: label,
  value: mockChartData.conversions.data[index],
}));

export function ChartsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <Card data-testid="chart-revenue" className="glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden texture-noise animate-bounce-in card-stack interactive">
        {/* Enhanced background decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full filter blur-2xl group-hover:scale-150 transition-transform duration-700 animate-float" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-400/5 to-cyan-400/5 rounded-full filter blur-xl animate-float" style={{ animationDelay: '2s' }} />
        
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Revenue Trends
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Monthly revenue performance</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="secondary" size="sm" className="glass rounded-full bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-300/30 hover:bg-blue-500/30">
                Revenue
              </Button>
              <Button variant="ghost" size="sm" className="glass-card rounded-full hover:bg-white/20 dark:hover:bg-white/10">
                Profit
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="h-64 glass-card rounded-lg p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'currentColor', fontSize: 12 }} />
                <YAxis 
                  tickFormatter={(value) => `$${(value / 1000)}k`}
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'currentColor', fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                  contentStyle={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="url(#revenueGradient)" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(217, 91%, 60%)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'hsl(217, 91%, 60%)', strokeWidth: 2 }}
                />
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
                    <stop offset="100%" stopColor="hsl(330, 81%, 60%)" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="chart-channels" className="glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden texture-noise animate-bounce-in card-stack interactive stagger-2">
        {/* Enhanced background decorative elements */}
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-emerald-400/10 to-cyan-400/10 rounded-full filter blur-2xl group-hover:scale-150 transition-transform duration-700 animate-float" />
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-violet-400/8 to-pink-400/8 rounded-full filter blur-lg animate-float" style={{ animationDelay: '1.5s' }} />
        
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Channel Performance
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Traffic by marketing channel</p>
            </div>
            <Button variant="ghost" size="sm" className="glass-card w-8 h-8 p-0 hover:bg-white/20 dark:hover:bg-white/10">
              ⋮
            </Button>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="h-64 glass-card rounded-lg p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="channel" axisLine={false} tickLine={false} tick={{ fill: 'currentColor', fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'currentColor', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="traffic" fill="url(#channelGradient)" radius={[6, 6, 0, 0]} />
                <defs>
                  <linearGradient id="channelGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
                    <stop offset="100%" stopColor="hsl(330, 81%, 60%)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="chart-conversions" className="glass-card hover:glass-intense transition-all duration-500 group relative overflow-hidden lg:col-span-1 texture-noise animate-bounce-in card-stack interactive stagger-3">
        {/* Enhanced background decorative elements */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-r from-violet-400/10 to-pink-400/10 rounded-full filter blur-2xl group-hover:scale-125 transition-transform duration-700 animate-float" />
        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-400/5 to-orange-400/5 rounded-full filter blur-xl animate-float" style={{ animationDelay: '4s' }} />
        
        <CardHeader className="relative z-10">
          <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Conversion Sources
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Top converting channels</p>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="h-48 glass-card rounded-lg p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={conversionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {conversionData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between glass-card rounded-lg p-2 hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
                <div className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-3 shadow-sm" 
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.name}</span>
                </div>
                <span className="text-sm font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
