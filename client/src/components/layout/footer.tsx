import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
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
  ChevronUp,
  ExternalLink,
  Check
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address to subscribe.",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      toast({
        title: "Successfully subscribed!",
        description: "You'll receive our latest insights and updates.",
      });
      setEmail("");
      
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    }, 500);
  };

  const handleSocialClick = (platform: string) => {
    toast({
      title: `Opening ${platform}`,
      description: `Redirecting to our ${platform} page...`,
    });
    // In a real app, these would be actual social media links
    window.open(`https://${platform.toLowerCase()}.com/admybrand`, '_blank');
  };

  const handleContactClick = (type: string, value: string) => {
    if (type === 'email') {
      window.location.href = `mailto:${value}`;
    } else if (type === 'phone') {
      window.location.href = `tel:${value}`;
    } else if (type === 'map') {
      window.open('https://maps.google.com/?q=San+Francisco,+CA', '_blank');
    }
    
    toast({
      title: `Opening ${type}`,
      description: `Launching ${type} application...`,
    });
  };

  const handleLegalClick = (page: string) => {
    toast({
      title: `${page}`,
      description: `Opening ${page.toLowerCase()} page...`,
    });
    // In a real app, these would navigate to actual legal pages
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
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleSocialClick('Twitter')}
                className="glass-card w-9 h-9 p-0 hover:bg-blue-500/20 dark:hover:bg-blue-500/10 btn-hover-glow animate-bounce-in stagger-1 interactive"
                data-testid="social-twitter"
              >
                <Twitter className="h-4 w-4 text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleSocialClick('LinkedIn')}
                className="glass-card w-9 h-9 p-0 hover:bg-blue-600/20 dark:hover:bg-blue-600/10 btn-hover-glow animate-bounce-in stagger-2 interactive"
                data-testid="social-linkedin"
              >
                <Linkedin className="h-4 w-4 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleSocialClick('GitHub')}
                className="glass-card w-9 h-9 p-0 hover:bg-gray-600/20 dark:hover:bg-gray-400/10 btn-hover-glow animate-bounce-in stagger-3 interactive"
                data-testid="social-github"
              >
                <Github className="h-4 w-4 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" />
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
              <Link href="/contact">
                <button 
                  className="flex items-center space-x-3 w-full text-left p-2 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                  data-testid="contact-email"
                >
                  <Mail className="h-4 w-4 text-blue-500 animate-pulse-glow" />
                  <span className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-colors">hello@admybrand.com</span>
                  <ExternalLink className="h-3 w-3 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Link>
              <Link href="/contact">
                <button 
                  className="flex items-center space-x-3 w-full text-left p-2 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                  data-testid="contact-phone"
                >
                  <Phone className="h-4 w-4 text-green-500 animate-wave" />
                  <span className="text-sm text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors">+1 (555) 123-4567</span>
                  <ExternalLink className="h-3 w-3 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Link>
              <Link href="/contact">
                <button 
                  className="flex items-center space-x-3 w-full text-left p-2 rounded-lg hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                  data-testid="contact-location"
                >
                  <MapPin className="h-4 w-4 text-violet-500 animate-bounce" />
                  <span className="text-sm text-gray-600 dark:text-gray-300 hover:text-violet-500 transition-colors">San Francisco, CA</span>
                  <ExternalLink className="h-3 w-3 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Link>
            </div>
            
            {/* Newsletter Signup */}
            <div className="glass-card rounded-lg p-4 mt-4 texture-noise animate-shimmer">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2 flex items-center">
                Stay Updated
                {isSubscribed && <Check className="h-4 w-4 text-green-500 ml-2 animate-bounce-in" />}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                Get the latest insights and product updates
              </p>
              <form onSubmit={handleNewsletterSignup} className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribed}
                  className="flex-1 glass-card border-white/20 dark:border-white/10 text-sm bg-transparent focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                  data-testid="newsletter-email"
                />
                <Button 
                  type="submit"
                  size="sm" 
                  disabled={isSubscribed}
                  className="bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4 btn-hover-glow animate-gradient hover:scale-105 transition-all duration-300"
                  data-testid="newsletter-subscribe"
                >
                  {isSubscribed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </form>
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
            <Link href="/privacy-policy">
              <Button 
                variant="ghost" 
                className="h-auto p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                data-testid="legal-privacy"
              >
                Privacy Policy
              </Button>
            </Link>
            <Link href="/terms-of-service">
              <Button 
                variant="ghost" 
                className="h-auto p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                data-testid="legal-terms"
              >
                Terms of Service
              </Button>
            </Link>
            <Link href="/support">
              <Button 
                variant="ghost" 
                className="h-auto p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 interactive"
                data-testid="legal-support"
              >
                Support
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 glass-card bg-gradient-to-r from-blue-500 to-violet-500 text-white w-12 h-12 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-50 btn-hover-glow animate-bounce-in animate-pulse-glow"
          data-testid="scroll-to-top"
        >
          <ChevronUp className="h-5 w-5 animate-bounce" />
        </Button>
      </div>
    </footer>
  );
};

export default Footer;