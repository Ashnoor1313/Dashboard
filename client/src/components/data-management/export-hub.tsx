import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Download, FileText, FileSpreadsheet, Calendar, Filter } from "lucide-react";
import { mockMetrics } from "@/lib/mock-data";

export function ExportHub() {
  const [selectedFormat, setSelectedFormat] = useState<string>("csv");
  const [selectedData, setSelectedData] = useState<string[]>(["revenue", "users", "conversions"]);
  const [dateRange, setDateRange] = useState<string>("last-30-days");
  const [isExporting, setIsExporting] = useState(false);

  const dataOptions = [
    { id: "revenue", label: "Revenue Data", icon: "💰" },
    { id: "users", label: "User Metrics", icon: "👥" },
    { id: "conversions", label: "Conversion Data", icon: "📈" },
    { id: "channels", label: "Channel Performance", icon: "📊" },
    { id: "campaigns", label: "Campaign Data", icon: "🎯" },
  ];

  const formatOptions = [
    { value: "csv", label: "CSV", icon: FileSpreadsheet },
    { value: "pdf", label: "PDF Report", icon: FileText },
    { value: "excel", label: "Excel", icon: FileSpreadsheet },
  ];

  const handleDataToggle = (dataId: string, checked: boolean) => {
    if (checked) {
      setSelectedData([...selectedData, dataId]);
    } else {
      setSelectedData(selectedData.filter(id => id !== dataId));
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock data based on selections
    const exportData = {
      format: selectedFormat,
      data: selectedData,
      dateRange,
      timestamp: new Date().toISOString(),
      metrics: mockMetrics
    };

    // Create download link
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admybrand-export-${Date.now()}.${selectedFormat}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setIsExporting(false);
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card texture-noise">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Download className="h-5 w-5 text-blue-500" />
            <CardTitle>Data Export Hub</CardTitle>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Export your analytics data in various formats
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Format Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Export Format</label>
            <Select value={selectedFormat} onValueChange={setSelectedFormat}>
              <SelectTrigger className="glass-card" data-testid="format-select">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                {formatOptions.map((format) => (
                  <SelectItem key={format.value} value={format.value}>
                    <div className="flex items-center space-x-2">
                      <format.icon className="h-4 w-4" />
                      <span>{format.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="space-y-3">
            <label className="text-sm font-medium flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Date Range</span>
            </label>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="glass-card" data-testid="date-range-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                <SelectItem value="last-90-days">Last 90 Days</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Data Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Data to Include</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {dataOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2 glass-card p-3 rounded-lg">
                  <Checkbox
                    id={option.id}
                    checked={selectedData.includes(option.id)}
                    onCheckedChange={(checked) => handleDataToggle(option.id, checked as boolean)}
                    data-testid={`data-${option.id}`}
                  />
                  <label htmlFor={option.id} className="text-sm flex items-center space-x-2 cursor-pointer">
                    <span>{option.icon}</span>
                    <span>{option.label}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Export Button */}
          <Button
            onClick={handleExport}
            disabled={selectedData.length === 0 || isExporting}
            className="w-full glass-card bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white border-0"
            data-testid="export-button"
          >
            {isExporting ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Exporting...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export Data</span>
              </div>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}