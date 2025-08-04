import { BarChart3, BellRing, FileText, Settings, TrendingUp, Users, Database, Palette } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Overview", href: "/", icon: TrendingUp, current: true },
  { name: "Analytics", href: "/analytics", icon: BarChart3, current: false },
  { name: "Campaigns", href: "/campaigns", icon: BellRing, current: false },
  { name: "Reports", href: "/reports", icon: FileText, current: false },
  { name: "Data Management", href: "/data-management", icon: Database, current: false },
  { name: "Collaboration", href: "/collaboration", icon: Users, current: false },
  { name: "Customization", href: "/customization", icon: Palette, current: false },
  { name: "Settings", href: "/settings", icon: Settings, current: false },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 glass border-r border-white/20 dark:border-white/10 transition-all duration-300 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      
      <div className="p-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg animate-glow">
            <BarChart3 className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              ADmyBRAND
            </h1>
            <p className="text-sm bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent font-medium">
              Insights
            </p>
          </div>
        </div>
      </div>

      <nav className="px-4 pb-6 relative z-10">
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`nav-link-${item.name.toLowerCase()}`}
              >
                <div
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 group relative overflow-hidden",
                    isActive
                      ? "text-white bg-gradient-to-r from-blue-500 to-violet-500 shadow-lg shadow-blue-500/25 transform scale-105"
                      : "text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 hover:backdrop-blur-sm hover:shadow-md hover:transform hover:scale-102"
                  )}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-violet-400/20 rounded-xl" />
                  )}
                  
                  <item.icon className="mr-3 h-5 w-5 relative z-10" />
                  <span className="relative z-10">{item.name}</span>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-400/10 to-violet-400/10" />
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
