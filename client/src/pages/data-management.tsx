import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExportHub } from "@/components/data-management/export-hub";
import { Database, Settings, Shield, Clock } from "lucide-react";

export default function DataManagement() {
  const dataFeatures = [
    {
      icon: Database,
      title: "Data Export",
      description: "Export analytics data in multiple formats",
      status: "Active"
    },
    {
      icon: Settings,
      title: "Custom Segments",
      description: "Create and manage audience segments",
      status: "Coming Soon"
    },
    {
      icon: Clock,
      title: "Automated Reports",
      description: "Schedule regular performance reports",
      status: "Coming Soon"
    },
    {
      icon: Shield,
      title: "Data Integration",
      description: "Connect external platforms and APIs",
      status: "Coming Soon"
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="glass-card p-8 rounded-xl texture-noise">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
            Data Management Hub
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Manage, export, and integrate your analytics data with powerful tools designed for marketing professionals.
          </p>
        </div>
      </div>

      {/* Features Overview */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-blue-500" />
            <span>Data Management Features</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dataFeatures.map((feature, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3" data-testid={`feature-${index}`}>
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-gradient-to-r from-blue-500/20 to-pink-500/20 rounded-lg">
                    <feature.icon className="h-5 w-5 text-blue-500" />
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    feature.status === 'Active' 
                      ? 'bg-green-500/20 text-green-700 dark:text-green-300' 
                      : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300'
                  }`}>
                    {feature.status}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Hub */}
      <ExportHub />

      {/* Coming Soon Features */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle>Upcoming Features</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Advanced data management capabilities coming soon
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Custom Audience Segments",
                description: "Create targeted segments based on user behavior, demographics, and engagement patterns.",
                eta: "Next Quarter"
              },
              {
                title: "Automated Report Scheduling",
                description: "Set up recurring reports delivered to your inbox with customizable frequency and format.",
                eta: "2 Weeks"
              },
              {
                title: "Third-Party Integrations",
                description: "Connect Google Analytics, Facebook Ads, Twitter Analytics, and more platforms.",
                eta: "Next Month"
              }
            ].map((feature, index) => (
              <div key={index} className="glass-card p-4 rounded-lg" data-testid={`upcoming-${index}`}>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{feature.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{feature.description}</p>
                  </div>
                  <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                    {feature.eta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}