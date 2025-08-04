import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Phone, Clock, Globe, Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    inquiryType: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 1 business day.",
    });
    
    setFormData({ name: '', email: '', company: '', message: '', inquiryType: 'general' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Building,
      title: "Headquarters",
      details: ["123 Innovation Drive", "San Francisco, CA 94107", "United States"],
      color: "text-blue-500"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["General: hello@admybrand.com", "Sales: sales@admybrand.com", "Support: support@admybrand.com"],
      color: "text-violet-500"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["Main: +1 (555) 123-4567", "Sales: +1 (555) 123-4568", "Support: +1 (555) 123-4569"],
      color: "text-emerald-500"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM PST", "Saturday: 10:00 AM - 4:00 PM PST", "Sunday: Closed"],
      color: "text-amber-500"
    }
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Innovation Drive, CA 94107",
      phone: "+1 (555) 123-4567",
      type: "Headquarters"
    },
    {
      city: "New York",
      address: "456 Broadway, NY 10013",
      phone: "+1 (555) 123-4570",
      type: "East Coast Office"
    },
    {
      city: "London",
      address: "789 Regent Street, W1B 2HT",
      phone: "+44 20 7123 4567",
      type: "European Office"
    }
  ];

  return (
    <div className="p-6 texture-noise animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-800 dark:from-white dark:via-blue-200 dark:to-violet-200 bg-clip-text text-transparent mb-2 animate-shimmer">
            Contact Us
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Get in touch with our team
          </p>
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {contactInfo.map((info, index) => (
            <Card key={index} className={`glass-card texture-noise animate-bounce-in card-stack interactive stagger-${index + 1}`}>
              <CardContent className="p-6 text-center">
                <info.icon className={`h-8 w-8 ${info.color} mx-auto mb-3 animate-pulse-glow`} />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-300">
                      {detail}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Contact Form */}
          <Card className="glass-card texture-noise animate-bounce-in card-stack">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Send Us a Message
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="glass-card"
                    data-testid="contact-name"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="glass-card"
                    data-testid="contact-email"
                  />
                </div>
                <Input
                  placeholder="Company (Optional)"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="glass-card"
                  data-testid="contact-company"
                />
                <Textarea
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={5}
                  className="glass-card"
                  data-testid="contact-message"
                />
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-violet-500 text-white btn-hover-glow animate-gradient hover:scale-105 transition-all duration-300"
                  data-testid="contact-submit"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Office Locations */}
          <Card className="glass-card texture-noise animate-bounce-in card-stack stagger-2">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                <Globe className="h-6 w-6 text-blue-500 mr-2" />
                Our Offices
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300">
                Visit us at any of our global locations
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="border-b border-white/10 dark:border-white/5 pb-4 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {office.city}
                      </h3>
                      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {office.type}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                        {office.address}
                      </p>
                      <p className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        {office.phone}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Placeholder */}
        <Card className="glass-card texture-noise animate-bounce-in card-stack">
          <CardContent className="p-6">
            <div className="bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-500 mx-auto mb-3 animate-bounce" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Interactive Map
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Find us on the map - coming soon with detailed directions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}