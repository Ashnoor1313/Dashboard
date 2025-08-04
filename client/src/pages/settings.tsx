import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/hooks/use-theme";
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Database, 
  Key, 
  Globe, 
  Mail, 
  Phone,
  Save,
  Upload,
  Trash2,
  Plus,
  X
} from "lucide-react";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    weekly: true
  });
  
  const [apiKeys, setApiKeys] = useState([
    { id: "1", name: "Google Ads API", key: "gads_****_****_****_1234", status: "active" },
    { id: "2", name: "Facebook API", key: "fb_****_****_****_5678", status: "active" },
    { id: "3", name: "LinkedIn API", key: "li_****_****_****_9012", status: "expired" },
  ]);

  const handleSaveProfile = () => {
    // Save profile logic here
    console.log("Profile saved");
  };

  const handleSaveNotifications = () => {
    // Save notifications logic here
    console.log("Notifications saved");
  };

  const handleAddApiKey = () => {
    // Add API key logic here
    console.log("Add API key");
  };

  const handleDeleteApiKey = (id: string) => {
    setApiKeys(apiKeys.filter(key => key.id !== id));
  };

  return (
    <div className="p-6 space-y-6" data-testid="settings-content">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-300 font-medium mt-1">
          Manage your account, preferences, and integrations
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="glass-card grid w-full grid-cols-5">
          <TabsTrigger value="profile" className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center space-x-2">
            <Palette className="h-4 w-4" />
            <span>Appearance</span>
          </TabsTrigger>
          <TabsTrigger value="integrations" className="flex items-center space-x-2">
            <Key className="h-4 w-4" />
            <span>Integrations</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Security</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="glass-card hover:glass-intense transition-all duration-300">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-violet-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">JD</span>
                  </div>
                  <Button size="sm" className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full glass-card">
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">John Doe</h3>
                  <p className="text-gray-600 dark:text-gray-300">Marketing Director</p>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    Pro Plan
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" defaultValue="John" className="glass-card border-white/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" defaultValue="Doe" className="glass-card border-white/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="john.doe@company.com" className="glass-card border-white/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" className="glass-card border-white/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" defaultValue="Digital Marketing Co." className="glass-card border-white/20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="est">
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="est">Eastern Time (EST)</SelectItem>
                      <SelectItem value="cst">Central Time (CST)</SelectItem>
                      <SelectItem value="mst">Mountain Time (MST)</SelectItem>
                      <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-blue-500 to-violet-500 text-white">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="glass-card hover:glass-intense transition-all duration-300">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between glass-card rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Email Notifications</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Receive updates via email</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.email} 
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>

                <div className="flex items-center justify-between glass-card rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Push Notifications</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Browser push notifications</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.push} 
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                </div>

                <div className="flex items-center justify-between glass-card rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-violet-500" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">SMS Alerts</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Critical alerts via SMS</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.sms} 
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                </div>

                <div className="flex items-center justify-between glass-card rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <Database className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Weekly Reports</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Weekly performance summaries</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.weekly} 
                    onCheckedChange={(checked) => setNotifications({...notifications, weekly: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveNotifications} className="bg-gradient-to-r from-blue-500 to-violet-500 text-white">
                  <Save className="mr-2 h-4 w-4" />
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Settings */}
        <TabsContent value="appearance" className="space-y-6">
          <Card className="glass-card hover:glass-intense transition-all duration-300">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Appearance & Theme
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Theme</Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Choose your preferred theme</p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: "light", label: "Light", description: "Clean and bright interface" },
                      { value: "dark", label: "Dark", description: "Easy on the eyes" },
                      { value: "system", label: "System", description: "Match system preference" }
                    ].map((themeOption) => (
                      <div
                        key={themeOption.value}
                        className={`glass-card rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                          theme === themeOption.value ? "ring-2 ring-blue-500 bg-blue-50/50 dark:bg-blue-900/50" : "hover:bg-white/20 dark:hover:bg-white/5"
                        }`}
                        onClick={() => setTheme(themeOption.value as any)}
                      >
                        <div className="text-center">
                          <div className="w-16 h-12 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded mb-3 mx-auto"></div>
                          <p className="font-medium text-gray-900 dark:text-white">{themeOption.label}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{themeOption.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-base font-medium">Display Density</Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Adjust the information density</p>
                  <Select defaultValue="comfortable">
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="comfortable">Comfortable</SelectItem>
                      <SelectItem value="spacious">Spacious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-base font-medium">Language</Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Choose your preferred language</p>
                  <Select defaultValue="en">
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Settings */}
        <TabsContent value="integrations" className="space-y-6">
          <Card className="glass-card hover:glass-intense transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  API Keys & Integrations
                </CardTitle>
                <Button onClick={handleAddApiKey} className="bg-gradient-to-r from-blue-500 to-violet-500 text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Add API Key
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiKeys.map((apiKey) => (
                  <div key={apiKey.id} className="glass-card rounded-lg p-4 hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                          <Key className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{apiKey.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">{apiKey.key}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={apiKey.status === "active" ? 
                          "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" : 
                          "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                        }>
                          {apiKey.status}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteApiKey(apiKey.id)}
                          className="glass-card hover:bg-red-500/20 text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card className="glass-card hover:glass-intense transition-all duration-300">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="glass-card rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Change Password</h3>
                  <div className="space-y-3">
                    <Input type="password" placeholder="Current password" className="glass-card border-white/20" />
                    <Input type="password" placeholder="New password" className="glass-card border-white/20" />
                    <Input type="password" placeholder="Confirm new password" className="glass-card border-white/20" />
                    <Button className="bg-gradient-to-r from-blue-500 to-violet-500 text-white">
                      Update Password
                    </Button>
                  </div>
                </div>

                <div className="glass-card rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
                    <Switch />
                  </div>
                </div>

                <div className="glass-card rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Active Sessions</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">Current Session</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Chrome on macOS • San Francisco, CA</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        Active
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="glass-card rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">Data Export</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Download a copy of your data
                  </p>
                  <Button variant="outline" className="glass-card border-white/20">
                    Request Data Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}