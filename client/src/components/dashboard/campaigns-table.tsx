import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Edit, Eye, Trash2, ArrowUpDown } from "lucide-react";
import { mockCampaigns } from "@/lib/mock-data";

export function CampaignsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredCampaigns = mockCampaigns
    .filter((campaign) => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           campaign.platform.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || campaign.status.toLowerCase() === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (!sortField) return 0;
      
      let aValue = a[sortField as keyof typeof a];
      let bValue = b[sortField as keyof typeof b];
      
      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = (bValue as string).toLowerCase();
      }
      
      if (sortDirection === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      "Active": "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
      "Paused": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
      "Completed": "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    };

    return (
      <Badge className={statusColors[status] || statusColors["Completed"]}>
        {status}
      </Badge>
    );
  };

  return (
    <Card data-testid="campaigns-table" className="glass-card hover:glass-intense transition-all duration-500 relative overflow-hidden texture-noise animate-bounce-in card-stack interactive">
      {/* Enhanced background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-400/5 to-violet-400/5 rounded-full filter blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-emerald-400/3 to-cyan-400/3 rounded-full filter blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      
      <CardHeader className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Campaign Performance
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium mt-1">Detailed breakdown of all active campaigns</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative glass-card rounded-lg p-1">
              <Input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 border-0 bg-transparent text-gray-700 dark:text-gray-300 placeholder:text-gray-500"
                data-testid="input-search-campaigns"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            
            <div className="glass-card rounded-lg p-1">
              <Select value={statusFilter} onValueChange={setStatusFilter} data-testid="select-campaign-status">
                <SelectTrigger className="w-40 border-0 bg-transparent text-gray-700 dark:text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-card border-white/20 dark:border-white/10">
                  <SelectItem value="all">All Campaigns</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              data-testid="button-new-campaign"
              className="glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white border-0 hover:from-blue-600 hover:to-violet-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0 relative z-10">
        <div className="overflow-x-auto glass-card rounded-lg m-4 texture-noise animate-shimmer">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-white/10 dark:border-white/5">
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 text-gray-700 dark:text-gray-300 font-semibold"
                  onClick={() => handleSort("name")}
                  data-testid="header-campaign-name"
                >
                  <div className="flex items-center">
                    Campaign Name
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                  onClick={() => handleSort("status")}
                  data-testid="header-status"
                >
                  <div className="flex items-center">
                    Status
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                  onClick={() => handleSort("budget")}
                  data-testid="header-budget"
                >
                  <div className="flex items-center">
                    Budget
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                  onClick={() => handleSort("spent")}
                  data-testid="header-spent"
                >
                  <div className="flex items-center">
                    Spent
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                  onClick={() => handleSort("conversions")}
                  data-testid="header-conversions"
                >
                  <div className="flex items-center">
                    Conversions
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:text-gray-700 dark:hover:text-gray-300"
                  onClick={() => handleSort("ctr")}
                  data-testid="header-ctr"
                >
                  <div className="flex items-center">
                    CTR
                    <ArrowUpDown className="ml-1 h-4 w-4" />
                  </div>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCampaigns.map((campaign) => (
                <TableRow 
                  key={campaign.id} 
                  className="hover:bg-white/20 dark:hover:bg-white/5 transition-all duration-300 border-b border-white/5 dark:border-white/5"
                  data-testid={`row-campaign-${campaign.id}`}
                >
                  <TableCell>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white text-xs font-medium">
                          {campaign.platform === "Google Ads" ? "G" : 
                           campaign.platform === "Facebook Ads" ? "F" : "L"}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {campaign.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {campaign.platform}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(campaign.status)}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900 dark:text-white">
                    ${campaign.budget.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900 dark:text-white">
                    ${campaign.spent.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900 dark:text-white">
                    {campaign.conversions}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900 dark:text-white">
                    {campaign.ctr}%
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-edit-${campaign.id}`}
                      >
                        <Edit className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-view-${campaign.id}`}
                      >
                        <Eye className="h-4 w-4 text-gray-400" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        data-testid={`button-delete-${campaign.id}`}
                      >
                        <Trash2 className="h-4 w-4 text-red-400" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="px-6 py-4 border-t border-white/10 dark:border-white/5 glass-card mx-4 mb-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Showing <span className="font-bold text-gray-800 dark:text-white">1</span> to{" "}
              <span className="font-bold text-gray-800 dark:text-white">{filteredCampaigns.length}</span> of{" "}
              <span className="font-bold text-gray-800 dark:text-white">{mockCampaigns.length}</span> results
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                disabled 
                data-testid="button-previous-page"
                className="glass-card border-white/20 dark:border-white/10 text-gray-600 dark:text-gray-300"
              >
                Previous
              </Button>
              <Button 
                variant="default" 
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-violet-500 text-white border-0 shadow-lg"
              >
                1
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                data-testid="button-page-2"
                className="glass-card border-white/20 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10"
              >
                2
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                data-testid="button-page-3"
                className="glass-card border-white/20 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10"
              >
                3
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                data-testid="button-next-page"
                className="glass-card border-white/20 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
