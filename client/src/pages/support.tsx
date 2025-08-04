import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Mail, Phone, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Support() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Support ticket submitted!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', subject: '', message: '', priority: 'medium' });
    setIsSubmitting(false);
  };

  const faqItems = [
    {
      question: "How do I connect my advertising accounts?",
      answer: "Go to Settings > Integrations and follow the step-by-step guide to connect your Google Ads, Facebook Ads, and other platforms."
    },
    {
      question: "Why is my data not updating in real-time?",
      answer: "Real-time data updates every 5-15 minutes depending on the platform. Some advertising APIs have rate limits that may cause slight delays."
    },
    {
      question: "Can I export my analytics reports?",
      answer: "Yes! You can export reports in PDF, CSV, or Excel format from any dashboard view using the export button."
    },
    {
      question: "How do I set up automated alerts?",
      answer: "Navigate to Settings > Alerts to configure notifications for budget thresholds, performance changes, and campaign status updates."
    }
  ];

  return (
    <div className="p-6 texture-noise animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-800 dark:from-white dark:via-blue-200 dark:to-violet-200 bg-clip-text text-transparent mb-2 animate-shimmer">
            Support Center
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Get help with ADmyBRAND Insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Contact Methods */}
          <Card className="glass-card texture-noise animate-bounce-in card-stack interactive">
            <CardHeader>
              <CardTitle className="flex items-center text-xl font-bold text-gray-900 dark:text-white">
                <MessageCircle className="h-6 w-6 text-blue-500 mr-2" />
                Live Chat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Get instant help from our support team
              </p>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mb-2">
                <CheckCircle className="h-3 w-3 mr-1" />
                Online
              </Badge>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Average response: 2 minutes
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card texture-noise animate-bounce-in card-stack interactive stagger-2">
            <CardHeader>
              <CardTitle className="flex items-center text-xl font-bold text-gray-900 dark:text-white">
                <Mail className="h-6 w-6 text-violet-500 mr-2" />
                Email Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Send us a detailed message
              </p>
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 mb-2">
                <Clock className="h-3 w-3 mr-1" />
                24/7 Available
              </Badge>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Response within 24 hours
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card texture-noise animate-bounce-in card-stack interactive stagger-3">
            <CardHeader>
              <CardTitle className="flex items-center text-xl font-bold text-gray-900 dark:text-white">
                <Phone className="h-6 w-6 text-emerald-500 mr-2" />
                Phone Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Speak directly with an expert
              </p>
              <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 mb-2">
                <AlertCircle className="h-3 w-3 mr-1" />
                Business Hours
              </Badge>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Mon-Fri 9AM-6PM PST
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact Form */}
          <Card className="glass-card texture-noise animate-bounce-in card-stack">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Submit a Ticket
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="glass-card"
                    data-testid="support-name"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="glass-card"
                    data-testid="support-email"
                  />
                </div>
                <div>
                  <Input
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                    className="glass-card"
                    data-testid="support-subject"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Describe your issue or question..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    rows={4}
                    className="glass-card"
                    data-testid="support-message"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-violet-500 text-white btn-hover-glow animate-gradient"
                  data-testid="support-submit"
                >
                  {isSubmitting ? "Submitting..." : "Submit Ticket"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card className="glass-card texture-noise animate-bounce-in card-stack stagger-2">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="border-b border-white/10 dark:border-white/5 pb-4 last:border-b-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {item.question}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}