import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Download, FileText, BarChart3, Calendar as CalendarIcon, Filter, Share2 } from "lucide-react";
import { format } from "date-fns";
import { exportToPDF, exportToCSV } from "@/lib/export-utils";

const reportsData = [
  {
    id: "1",
    name: "Monthly Performance Report",
    type: "Performance",
    period: "June 2024",
    status: "Ready",
    generatedAt: new Date("2024-06-30"),
    size: "2.4 MB",
    downloads: 45
  },
  {
    id: "2", 
    name: "Q2 Campaign Analysis",
    type: "Campaign",
    period: "Q2 2024",
    status: "Ready",
    generatedAt: new Date("2024-06-28"),
    size: "5.1 MB",
    downloads: 78
  },
  {
    id: "3",
    name: "ROI Analysis Report",
    type: "Financial",
    period: "May 2024",
    status: "Processing",
    generatedAt: new Date("2024-05-31"),
    size: "1.8 MB",
    downloads: 23
  },
  {
    id: "4",
    name: "Channel Performance Deep Dive",
    type: "Analytics",
    period: "June 2024",
    status: "Ready",
    generatedAt: new Date("2024-06-25"),
    size: "3.2 MB",
    downloads: 92
  },
  {
    id: "5",
    name: "Conversion Funnel Analysis",
    type: "Conversion",
    period: "June 2024",
    status: "Failed",
    generatedAt: new Date("2024-06-20"),
    size: "0 MB",
    downloads: 0
  }
];

const reportTemplates = [
  {
    name: "Executive Summary",
    description: "High-level overview for stakeholders",
    icon: BarChart3,
    estimatedTime: "2-3 minutes"
  },
  {
    name: "Campaign Performance",
    description: "Detailed campaign metrics and insights",
    icon: FileText,
    estimatedTime: "5-7 minutes"
  },
  {
    name: "ROI & Financial Analysis",
    description: "Revenue, costs, and profitability analysis",
    icon: BarChart3,
    estimatedTime: "3-5 minutes"
  },
  {
    name: "Custom Report",
    description: "Build your own report with specific metrics",
    icon: FileText,
    estimatedTime: "Variable"
  }
];

export default function Reports() {
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined
  });
  const [reportType, setReportType] = useState("all");
  const [reportStatus, setReportStatus] = useState("all");

  const filteredReports = reportsData.filter((report) => {
    const matchesType = reportType === "all" || report.type.toLowerCase() === reportType;
    const matchesStatus = reportStatus === "all" || report.status.toLowerCase() === reportStatus;
    return matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      "Ready": "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      "Processing": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      "Failed": "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    };

    return (
      <Badge className={statusColors[status] || statusColors["Ready"]}>
        {status}
      </Badge>
    );
  };

  const handleExport = (report: typeof reportsData[0]) => {
    if (report.status === "Ready") {
      const choice = confirm("Export as PDF (OK) or CSV (Cancel)?");
      if (choice) {
        exportToPDF([report], `${report.name}.pdf`);
      } else {
        exportToCSV([report], `${report.name}.csv`);
      }
    }
  };

  return (
    <div className="p-6 space-y-6" data-testid="reports-content">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
            Reports & Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-300 font-medium mt-1">
            Generate and download comprehensive marketing reports
          </p>
        </div>
        <Button className="glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white border-0 hover:shadow-lg hover:scale-105 transition-all duration-300">
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Report Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTemplates.map((template, index) => (
          <Card key={template.name} className="glass-card hover:glass-intense transition-all duration-300 group cursor-pointer">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-violet-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <template.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{template.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{template.description}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Est. {template.estimatedTime}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="glass-card rounded-lg p-1">
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-40 border-0 bg-transparent">
                    <SelectValue placeholder="Report Type" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="performance">Performance</SelectItem>
                    <SelectItem value="campaign">Campaign</SelectItem>
                    <SelectItem value="financial">Financial</SelectItem>
                    <SelectItem value="analytics">Analytics</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="glass-card rounded-lg p-1">
                <Select value={reportStatus} onValueChange={setReportStatus}>
                  <SelectTrigger className="w-40 border-0 bg-transparent">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="glass-card border-white/20 text-gray-700 dark:text-gray-300">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd, y")} -{" "}
                          {format(dateRange.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick a date range</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="glass-card border-white/20 w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing {filteredReports.length} of {reportsData.length} reports
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <Card className="glass-card hover:glass-intense transition-all duration-500">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Generated Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="glass-card rounded-lg p-4 hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {report.name}
                      </h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-sm text-gray-500 dark:text-gray-400">{report.type}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{report.period}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{report.size}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {getStatusBadge(report.status)}
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {report.downloads} downloads
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleExport(report)}
                        disabled={report.status !== "Ready"}
                        className="glass-card hover:bg-white/20 dark:hover:bg-white/10 disabled:opacity-50"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="glass-card hover:bg-white/20 dark:hover:bg-white/10"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Total Reports Generated", value: "127", subtitle: "This month" },
          { title: "Most Downloaded", value: "Channel Performance", subtitle: "92 downloads" },
          { title: "Average Generation Time", value: "4.2 min", subtitle: "Last 30 days" },
        ].map((stat, index) => (
          <Card key={stat.title} className="glass-card hover:glass-intense transition-all duration-300">
            <CardContent className="p-6 text-center">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider mb-2">
                {stat.title}
              </p>
              <p className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}