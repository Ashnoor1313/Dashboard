import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Edit, Eye, Trash2, Play, Pause, Copy, MoreHorizontal } from "lucide-react";
import { mockCampaigns } from "@/lib/mock-data";

export default function Campaigns() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredCampaigns = mockCampaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.platform.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || campaign.status.toLowerCase() === statusFilter;
    const matchesPlatform = platformFilter === "all" || campaign.platform.toLowerCase() === platformFilter;
    return matchesSearch && matchesStatus && matchesPlatform;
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

  const getPlatformIcon = (platform: string) => {
    const icons: Record<string, string> = {
      "Google Ads": "G",
      "Facebook Ads": "F", 
      "LinkedIn Ads": "L",
      "Twitter Ads": "T"
    };
    return icons[platform] || "?";
  };

  return (
    <div className="p-6 space-y-6" data-testid="campaigns-content">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
            Campaign Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300 font-medium mt-1">
            Create, manage, and optimize your marketing campaigns
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white border-0 hover:shadow-lg hover:scale-105 transition-all duration-300">
              <Plus className="mr-2 h-4 w-4" />
              Create Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/20 dark:border-white/10">
            <DialogHeader>
              <DialogTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Create New Campaign
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="campaign-name">Campaign Name</Label>
                <Input id="campaign-name" placeholder="Enter campaign name" className="glass-card border-white/20" />
              </div>
              <div>
                <Label htmlFor="platform">Platform</Label>
                <Select>
                  <SelectTrigger className="glass-card border-white/20">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="google">Google Ads</SelectItem>
                    <SelectItem value="facebook">Facebook Ads</SelectItem>
                    <SelectItem value="linkedin">LinkedIn Ads</SelectItem>
                    <SelectItem value="twitter">Twitter Ads</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="budget">Budget ($)</Label>
                <Input id="budget" type="number" placeholder="5000" className="glass-card border-white/20" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Campaign description..." className="glass-card border-white/20" />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="glass-card border-white/20">
                  Cancel
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-violet-500 text-white">
                  Create Campaign
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Total Campaigns", value: "24", color: "from-blue-500 to-blue-600" },
          { title: "Active", value: "18", color: "from-green-500 to-green-600" },
          { title: "Paused", value: "4", color: "from-yellow-500 to-yellow-600" },
          { title: "Completed", value: "2", color: "from-gray-500 to-gray-600" },
        ].map((stat, index) => (
          <Card key={stat.title} className="glass-card hover:glass-intense transition-all duration-300">
            <CardContent className="p-6 text-center">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                {stat.title}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mt-2">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Search */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative glass-card rounded-lg p-1">
                <Input
                  type="text"
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64 border-0 bg-transparent"
                  data-testid="search-campaigns"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
              
              <div className="glass-card rounded-lg p-1">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40 border-0 bg-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="glass-card rounded-lg p-1">
                <Select value={platformFilter} onValueChange={setPlatformFilter}>
                  <SelectTrigger className="w-40 border-0 bg-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="all">All Platforms</SelectItem>
                    <SelectItem value="google ads">Google Ads</SelectItem>
                    <SelectItem value="facebook ads">Facebook Ads</SelectItem>
                    <SelectItem value="linkedin ads">LinkedIn Ads</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300">
              Showing {filteredCampaigns.length} of {mockCampaigns.length} campaigns
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns Table */}
      <Card className="glass-card hover:glass-intense transition-all duration-500">
        <CardContent className="p-0">
          <div className="glass-card rounded-lg m-4 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-white/10">
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Campaign</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Status</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Platform</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Budget</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Spent</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Conversions</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">CTR</TableHead>
                  <TableHead className="text-gray-700 dark:text-gray-300 font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCampaigns.map((campaign) => (
                  <TableRow 
                    key={campaign.id} 
                    className="hover:bg-white/10 dark:hover:bg-white/5 transition-colors border-b border-white/5"
                    data-testid={`campaign-row-${campaign.id}`}
                  >
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            {getPlatformIcon(campaign.platform)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {campaign.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Created {campaign.createdAt.toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(campaign.status)}
                    </TableCell>
                    <TableCell className="text-gray-700 dark:text-gray-300">
                      {campaign.platform}
                    </TableCell>
                    <TableCell className="font-semibold text-gray-900 dark:text-white">
                      ${campaign.budget.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-gray-700 dark:text-gray-300">
                      ${campaign.spent.toLocaleString()}
                    </TableCell>
                    <TableCell className="font-semibold text-gray-900 dark:text-white">
                      {campaign.conversions}
                    </TableCell>
                    <TableCell className="text-gray-700 dark:text-gray-300">
                      {campaign.ctr}%
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Button variant="ghost" size="sm" className="glass-card w-8 h-8 p-0 hover:bg-white/20">
                          {campaign.status === "Active" ? 
                            <Pause className="h-4 w-4 text-yellow-500" /> : 
                            <Play className="h-4 w-4 text-green-500" />
                          }
                        </Button>
                        <Button variant="ghost" size="sm" className="glass-card w-8 h-8 p-0 hover:bg-white/20">
                          <Edit className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="sm" className="glass-card w-8 h-8 p-0 hover:bg-white/20">
                          <Copy className="h-4 w-4 text-gray-500" />
                        </Button>
                        <Button variant="ghost" size="sm" className="glass-card w-8 h-8 p-0 hover:bg-white/20">
                          <MoreHorizontal className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}