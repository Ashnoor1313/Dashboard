import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, TrendingUp, Users, DollarSign, BarChart3, Clock, ArrowRight } from "lucide-react";
import { mockMetrics, mockChartData } from "@/lib/mock-data";

interface SearchResult {
  id: string;
  type: "metric" | "chart" | "insight" | "page";
  title: string;
  description: string;
  value?: string;
  icon: any;
  category: string;
  relevance: number;
}

export function GlobalSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const searchData: SearchResult[] = [
    {
      id: "1",
      type: "metric",
      title: "Total Revenue",
      description: `Current revenue is $${mockMetrics.revenue.toLocaleString()}`,
      value: `$${mockMetrics.revenue.toLocaleString()}`,
      icon: DollarSign,
      category: "Revenue",
      relevance: 95
    },
    {
      id: "2",
      type: "metric",
      title: "Active Users",
      description: `${mockMetrics.users.toLocaleString()} active users this month`,
      value: mockMetrics.users.toLocaleString(),
      icon: Users,
      category: "Users",
      relevance: 90
    },
    {
      id: "3",
      type: "chart",
      title: "Revenue Trends",
      description: "Monthly revenue performance chart with growth indicators",
      icon: TrendingUp,
      category: "Analytics",
      relevance: 85
    },
    {
      id: "4",
      type: "insight",
      title: "Conversion Rate Improvement",
      description: "Social media channels showing 23% increase in conversions",
      icon: BarChart3,
      category: "Insights",
      relevance: 80
    },
    {
      id: "5",
      type: "page",
      title: "Campaign Management",
      description: "Manage and monitor your marketing campaigns",
      icon: ArrowRight,
      category: "Navigation",
      relevance: 70
    }
  ];

  const filterCategories = ["All", "Revenue", "Users", "Analytics", "Insights", "Navigation"];

  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true);
      
      // Simulate search delay
      const timer = setTimeout(() => {
        const filtered = searchData.filter(item => {
          const matchesQuery = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.category.toLowerCase().includes(searchQuery.toLowerCase());
          
          const matchesFilter = selectedFilters.length === 0 || 
                               selectedFilters.includes("All") ||
                               selectedFilters.includes(item.category);
          
          return matchesQuery && matchesFilter;
        }).sort((a, b) => b.relevance - a.relevance);
        
        setResults(filtered);
        setIsSearching(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, selectedFilters]);

  const toggleFilter = (filter: string) => {
    if (filter === "All") {
      setSelectedFilters(["All"]);
    } else {
      setSelectedFilters(prev => {
        const newFilters = prev.filter(f => f !== "All");
        if (newFilters.includes(filter)) {
          return newFilters.filter(f => f !== filter);
        } else {
          return [...newFilters, filter];
        }
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "metric": return "bg-blue-500/20 text-blue-700 dark:text-blue-300";
      case "chart": return "bg-pink-500/20 text-pink-700 dark:text-pink-300";
      case "insight": return "bg-purple-500/20 text-purple-700 dark:text-purple-300";
      case "page": return "bg-green-500/20 text-green-700 dark:text-green-300";
      default: return "bg-gray-500/20 text-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <Card className="glass-card texture-noise">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search metrics, charts, insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass-card border-0 bg-transparent rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              data-testid="global-search-input"
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              </div>
            )}
          </div>

          {/* Filters */}
          {searchQuery && (
            <div className="flex items-center space-x-2 mt-4">
              <Filter className="h-4 w-4 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {filterCategories.map((category) => (
                  <Button
                    key={category}
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFilter(category)}
                    className={`glass rounded-full transition-all duration-300 ${
                      selectedFilters.includes(category) || (selectedFilters.length === 0 && category === "All")
                        ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-300/30'
                        : 'hover:bg-white/20 dark:hover:bg-white/10'
                    }`}
                    data-testid={`filter-${category.toLowerCase()}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchQuery && (
        <Card className="glass-card texture-noise">
          <CardContent className="p-4">
            {results.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    Search Results ({results.length})
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {isSearching ? "Searching..." : "Found"}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  {results.map((result) => (
                    <div
                      key={result.id}
                      className="glass-card p-4 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                      data-testid={`search-result-${result.id}`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-gradient-to-r from-blue-500/20 to-pink-500/20 rounded-lg">
                          <result.icon className="h-4 w-4 text-blue-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
                              {result.title}
                            </h4>
                            <Badge className={`text-xs ${getTypeColor(result.type)}`}>
                              {result.type}
                            </Badge>
                            {result.value && (
                              <Badge variant="outline" className="text-xs font-mono">
                                {result.value}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {result.description}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {result.category}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {result.relevance}% match
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Try adjusting your search terms or filters
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}