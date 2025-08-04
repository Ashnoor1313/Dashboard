import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Heart,
  TrendingUp,
  Shield,
  Globe,
  Users,
  ChevronUp
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-20">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-50/80 via-white/40 to-transparent dark:from-gray-900/80 dark:via-gray-800/40 backdrop-blur-xl border-t border-white/20 dark:border-white/10" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-violet-400/10 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-gradient-to-tl from-emerald-400/10 to-cyan-400/10 rounded-full filter blur-3xl" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                ADmyBRAND
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Empowering digital marketing agencies with cutting-edge analytics and insights. 
              Transform your data into actionable marketing strategies.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="glass-card w-9 h-9 p-0 hover:bg-white/20 dark:hover:bg-white/10">
                <Twitter className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </Button>
              <Button variant="ghost" size="sm" className="glass-card w-9 h-9 p-0 hover:bg-white/20 dark:hover:bg-white/10">
                <Linkedin className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </Button>
              <Button variant="ghost" size="sm" className="glass-card w-9 h-9 p-0 hover:bg-white/20 dark:hover:bg-white/10">
                <Github className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <nav className="space-y-2">
              {[
                { label: "Dashboard", href: "/" },
                { label: "Analytics", href: "/analytics" },
                { label: "Campaigns", href: "/campaigns" },
                { label: "Reports", href: "/reports" },
                { label: "Settings", href: "/settings" }
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start h-auto p-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Features</h3>
            <nav className="space-y-2">
              {[
                { icon: TrendingUp, label: "Real-time Analytics" },
                { icon: Users, label: "Campaign Management" },
                { icon: Shield, label: "Data Security" },
                { icon: Globe, label: "Multi-platform Support" }
              ].map((feature) => (
                <div key={feature.label} className="flex items-center space-x-2">
                  <feature.icon className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{feature.label}</span>
                </div>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300">hello@admybrand.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300">San Francisco, CA</span>
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <div className="glass-card rounded-lg p-4 mt-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Stay Updated</h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                Get the latest insights and product updates
              </p>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-white/10 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button size="sm" className="bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20 dark:bg-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-300">
            <span>© 2024 ADmyBRAND Insights. Made with</span>
            <Heart className="h-4 w-4 text-red-500 mx-1" />
            <span>for digital marketers</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <Button variant="ghost" className="h-auto p-0 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Privacy Policy
            </Button>
            <Button variant="ghost" className="h-auto p-0 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Terms of Service
            </Button>
            <Button variant="ghost" className="h-auto p-0 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Support
            </Button>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 z-50"
          data-testid="scroll-to-top"
        >
          <ChevronUp className="h-5 w-5" />
        </Button>
      </div>
    </footer>
  );
};

export default Footer;