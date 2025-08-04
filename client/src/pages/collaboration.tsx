import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TeamHub } from "@/components/collaboration/team-hub";
import { Users, MessageSquare, Share2, Bell, Target, Zap } from "lucide-react";

export default function Collaboration() {
  const collaborationFeatures = [
    {
      icon: Users,
      title: "Team Management",
      description: "Manage team members and their access levels",
      status: "Active"
    },
    {
      icon: MessageSquare,
      title: "Team Discussion",
      description: "Real-time comments and insights sharing",
      status: "Active"
    },
    {
      icon: Share2,
      title: "Dashboard Sharing",
      description: "Share dashboards with clients and stakeholders",
      status: "Coming Soon"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Automated notifications for key metrics",
      status: "Coming Soon"
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Collaborative goal setting and monitoring",
      status: "Coming Soon"
    },
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Automate repetitive collaboration tasks",
      status: "Coming Soon"
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="glass-card p-8 rounded-xl texture-noise">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
            Team Collaboration
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Work together seamlessly with powerful collaboration tools designed for marketing teams and agencies.
          </p>
        </div>
      </div>

      {/* Features Overview */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-pink-500" />
            <span>Collaboration Features</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collaborationFeatures.map((feature, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3" data-testid={`collab-feature-${index}`}>
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-gradient-to-r from-pink-500/20 to-blue-500/20 rounded-lg">
                    <feature.icon className="h-5 w-5 text-pink-500" />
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

      {/* Team Hub */}
      <TeamHub />

      {/* Best Practices */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle>Collaboration Best Practices</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Tips for effective team collaboration in marketing analytics
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Regular Data Reviews",
                description: "Schedule weekly team meetings to review key metrics and discuss insights collaboratively.",
                tip: "Use dashboard comments to prepare talking points before meetings."
              },
              {
                title: "Clear Role Definitions",
                description: "Define who is responsible for monitoring specific metrics and KPIs within your team.",
                tip: "Set up alerts for metric owners to stay informed of significant changes."
              },
              {
                title: "Shared Goals & Targets",
                description: "Establish team-wide goals and track progress transparently across all campaigns.",
                tip: "Create shared dashboards that everyone can access and contribute to."
              },
              {
                title: "Knowledge Sharing",
                description: "Document insights and learnings from campaigns to build institutional knowledge.",
                tip: "Use the discussion feature to capture and share campaign insights."
              }
            ].map((practice, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-2" data-testid={`practice-${index}`}>
                <h4 className="font-medium text-gray-900 dark:text-white">{practice.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{practice.description}</p>
                <div className="bg-blue-500/10 text-blue-700 dark:text-blue-300 p-2 rounded text-xs">
                  💡 <strong>Pro Tip:</strong> {practice.tip}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}