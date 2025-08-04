import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { mockChartData } from "@/lib/mock-data";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(160, 84%, 39%)", "hsl(258, 90%, 66%)"];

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
      <Card data-testid="chart-revenue">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Revenue Trends</CardTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">Monthly revenue performance</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="secondary" size="sm">Revenue</Button>
              <Button variant="ghost" size="sm">Profit</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis 
                  tickFormatter={(value) => `$${(value / 1000)}k`}
                />
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(217, 91%, 60%)" 
                  strokeWidth={2}
                  fill="hsl(217, 91%, 60%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="chart-channels">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Channel Performance</CardTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">Traffic by marketing channel</p>
            </div>
            <Button variant="ghost" size="sm">
              ⋮
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="channel" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="traffic" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="chart-conversions">
        <CardHeader>
          <CardTitle>Conversion Sources</CardTitle>
          <p className="text-sm text-gray-500 dark:text-gray-400">Top converting channels</p>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={conversionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {conversionData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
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
