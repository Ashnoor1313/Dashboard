import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeCustomizer } from "@/components/user-experience/theme-customizer";
import { GlobalSearch } from "@/components/user-experience/global-search";
import { Palette, Search, Smartphone, Zap, Eye, Layout } from "lucide-react";

export default function Customization() {
  const uxFeatures = [
    {
      icon: Palette,
      title: "Theme Customization",
      description: "Personalize colors, dark mode, and visual effects",
      status: "Active"
    },
    {
      icon: Search,
      title: "Global Search",
      description: "Find any metric, chart, or insight instantly",
      status: "Active"
    },
    {
      icon: Layout,
      title: "Dashboard Layouts",
      description: "Drag-and-drop widget arrangement",
      status: "Coming Soon"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimization",
      description: "Responsive design for all devices",
      status: "Active"
    },
    {
      icon: Eye,
      title: "Accessibility",
      description: "Screen reader and keyboard navigation support",
      status: "Active"
    },
    {
      icon: Zap,
      title: "Performance Mode",
      description: "Optimized loading for slower connections",
      status: "Coming Soon"
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="glass-card p-8 rounded-xl texture-noise">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            User Experience & Customization
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Personalize your dashboard experience with powerful customization options and enhanced user interface features.
          </p>
        </div>
      </div>

      {/* Features Overview */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Palette className="h-5 w-5 text-purple-500" />
            <span>User Experience Features</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uxFeatures.map((feature, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3" data-testid={`ux-feature-${index}`}>
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-lg">
                    <feature.icon className="h-5 w-5 text-purple-500" />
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

      {/* Global Search */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Global Search</h2>
        <GlobalSearch />
      </div>

      {/* Theme Customizer */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Theme Customization</h2>
        <ThemeCustomizer />
      </div>

      {/* Accessibility Features */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="h-5 w-5 text-green-500" />
            <span>Accessibility Features</span>
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Built-in accessibility features for inclusive user experience
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Keyboard Navigation",
                description: "Navigate the entire dashboard using only keyboard shortcuts",
                keys: ["Tab", "Enter", "Space", "Arrow Keys"]
              },
              {
                title: "Screen Reader Support",
                description: "Full compatibility with JAWS, NVDA, and VoiceOver",
                keys: ["ARIA Labels", "Semantic HTML", "Role Attributes"]
              },
              {
                title: "High Contrast Mode",
                description: "Enhanced visibility for users with visual impairments",
                keys: ["Auto-detect", "Manual Toggle", "Custom Colors"]
              },
              {
                title: "Reduced Motion",
                description: "Respect system preferences for reduced motion",
                keys: ["Auto-detect", "Manual Override", "Static Fallbacks"]
              }
            ].map((feature, index) => (
              <div key={index} className="glass-card p-4 rounded-lg space-y-3" data-testid={`accessibility-${index}`}>
                <h4 className="font-medium text-gray-900 dark:text-white">{feature.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{feature.description}</p>
                <div className="flex flex-wrap gap-1">
                  {feature.keys.map((key, keyIndex) => (
                    <span key={keyIndex} className="text-xs bg-gray-500/20 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
                      {key}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card className="glass-card texture-noise">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            <span>Performance Optimization</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { metric: "Page Load", value: "< 2s", status: "excellent" },
              { metric: "First Paint", value: "< 1s", status: "excellent" },
              { metric: "Interactive", value: "< 3s", status: "good" },
              { metric: "Bundle Size", value: "< 500KB", status: "excellent" },
              { metric: "API Response", value: "< 200ms", status: "excellent" },
              { metric: "Memory Usage", value: "< 50MB", status: "good" }
            ].map((metric, index) => (
              <div key={index} className="glass-card p-4 rounded-lg text-center" data-testid={`performance-${index}`}>
                <h4 className="font-medium text-gray-900 dark:text-white">{metric.metric}</h4>
                <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                  {metric.value}
                </p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  metric.status === 'excellent' 
                    ? 'bg-green-500/20 text-green-700 dark:text-green-300' 
                    : 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300'
                }`}>
                  {metric.status}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}