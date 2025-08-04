import { Moon, Sun, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/hooks/use-theme";
import { exportToPDF, exportToCSV } from "@/lib/export-utils";
import { mockCampaigns } from "@/lib/mock-data";

export function Header() {
  const { theme, setTheme } = useTheme();

  const handleExport = () => {
    const choice = confirm("Export as PDF (OK) or CSV (Cancel)?");
    if (choice) {
      exportToPDF(mockCampaigns, "campaigns-report.pdf");
    } else {
      exportToCSV(mockCampaigns, "campaigns-report.csv");
    }
  };

  return (
    <header className="glass-card border-b border-white/20 dark:border-white/10 px-6 py-4 transition-all duration-300 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />
      
      <div className="flex items-center justify-between relative z-10">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
            Dashboard Overview
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 font-medium">
            Monitor your marketing performance in real-time
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="glass rounded-lg p-1">
            <Select defaultValue="7days" data-testid="date-range-select">
              <SelectTrigger className="w-40 border-0 bg-transparent text-gray-700 dark:text-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glass-card border-white/20 dark:border-white/10">
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            variant="outline" 
            onClick={handleExport}
            data-testid="button-export"
            className="glass-card border-white/30 dark:border-white/20 text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            data-testid="button-theme-toggle"
            className="glass-card w-10 h-10 p-0 border-white/30 dark:border-white/20 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:scale-110"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white/20 dark:ring-white/10 hover:scale-110 transition-transform duration-300">
              <span className="text-white text-sm font-bold">JD</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
