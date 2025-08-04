import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Palette, Monitor, Sun, Moon, Zap, Eye, Sparkles, Check } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeCustomizer() {
  const { 
    darkMode, 
    setDarkMode, 
    accentColor, 
    setAccentColor, 
    glassEffect, 
    setGlassEffect, 
    reducedMotion, 
    setReducedMotion 
  } = useTheme();
  
  const [animations, setAnimations] = useState(true);
  const { toast } = useToast();

  const colorThemes = [
    { id: "blue-pink", name: "Ocean Sunset", colors: ["from-blue-500", "to-pink-500"], preview: "bg-gradient-to-r from-blue-500 to-pink-500" },
    { id: "purple-cyan", name: "Digital Dream", colors: ["from-purple-500", "to-cyan-500"], preview: "bg-gradient-to-r from-purple-500 to-cyan-500" },
    { id: "green-blue", name: "Nature Flow", colors: ["from-green-500", "to-blue-500"], preview: "bg-gradient-to-r from-green-500 to-blue-500" },
    { id: "orange-red", name: "Sunset Glow", colors: ["from-orange-500", "to-red-500"], preview: "bg-gradient-to-r from-orange-500 to-red-500" },
    { id: "indigo-purple", name: "Galaxy Night", colors: ["from-indigo-500", "to-purple-500"], preview: "bg-gradient-to-r from-indigo-500 to-purple-500" },
  ];

  const applyTheme = () => {
    // Theme is already applied in real-time through the ThemeProvider
    // Show success feedback
    toast({
      title: "Theme Applied!",
      description: "Your customization settings have been saved.",
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card texture-noise">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Palette className="h-5 w-5 text-blue-500" />
            <CardTitle>Theme Customization</CardTitle>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Personalize your dashboard appearance
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between glass-card p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500/20 to-pink-500/20 rounded-lg">
                {darkMode ? <Moon className="h-5 w-5 text-blue-300" /> : <Sun className="h-5 w-5 text-yellow-500" />}
              </div>
              <div>
                <h4 className="font-medium">Dark Mode</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Switch between light and dark themes
                </p>
              </div>
            </div>
            <Switch 
              checked={darkMode} 
              onCheckedChange={setDarkMode}
              data-testid="dark-mode-toggle"
            />
          </div>

          {/* Color Themes */}
          <div className="space-y-3">
            <h4 className="font-medium flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>Accent Colors</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {colorThemes.map((theme) => (
                <div 
                  key={theme.id}
                  className={`glass-card p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                    accentColor === theme.id ? 'ring-2 ring-blue-500 bg-white/20 dark:bg-white/10' : 'hover:bg-white/10 dark:hover:bg-white/5'
                  }`}
                  onClick={() => setAccentColor(theme.id)}
                  data-testid={`theme-${theme.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full ${theme.preview}`}></div>
                    <div>
                      <p className="font-medium text-sm">{theme.name}</p>
                      <div className="flex space-x-1 mt-1">
                        {theme.colors.map((color, index) => (
                          <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                            {color.split('-')[1]}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Glass Effect Intensity */}
          <div className="space-y-3">
            <h4 className="font-medium flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Glass Effect Intensity</span>
            </h4>
            <div className="glass-card p-4 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Transparency Level</span>
                <span className="text-sm font-medium">{glassEffect}%</span>
              </div>
              <Slider
                value={[glassEffect]}
                onValueChange={(value) => setGlassEffect(value[0])}
                max={100}
                min={0}
                step={10}
                className="w-full"
                data-testid="glass-effect-slider"
              />
            </div>
          </div>

          {/* Animation Settings */}
          <div className="space-y-3">
            <h4 className="font-medium flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Motion Settings</span>
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between glass-card p-3 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Enable Animations</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Smooth transitions and effects</p>
                </div>
                <Switch 
                  checked={animations} 
                  onCheckedChange={setAnimations}
                  data-testid="animations-toggle"
                />
              </div>
              <div className="flex items-center justify-between glass-card p-3 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Reduced Motion</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Minimize motion for accessibility</p>
                </div>
                <Switch 
                  checked={reducedMotion} 
                  onCheckedChange={setReducedMotion}
                  data-testid="reduced-motion-toggle"
                />
              </div>
            </div>
          </div>

          {/* Apply Button */}
          <Button
            onClick={applyTheme}
            className="w-full glass-card bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 text-white border-0"
            data-testid="apply-theme"
          >
            <Monitor className="h-4 w-4 mr-2" />
            Apply Theme Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}