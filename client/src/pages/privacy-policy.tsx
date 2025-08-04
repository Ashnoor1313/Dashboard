import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="p-6 texture-noise animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-800 dark:from-white dark:via-blue-200 dark:to-violet-200 bg-clip-text text-transparent mb-2 animate-shimmer">
            Privacy Policy
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Your privacy is important to us
          </p>
        </div>

        <Card className="glass-card texture-noise animate-bounce-in mb-6">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Information We Collect
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We collect information you provide directly to us, such as when you create an account, 
              use our services, or contact us for support. This includes your name, email address, 
              and marketing campaign data.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We also automatically collect certain information about your device and usage of our 
              services, including IP address, browser type, operating system, and analytics data 
              to improve our platform.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in mb-6 stagger-2">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              How We Use Your Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We use your information to provide, maintain, and improve our analytics services, 
              process transactions, send you technical notices and support messages, and respond 
              to your requests and inquiries.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We may also use your information to develop new features, conduct research and 
              analysis to improve our services, and send you marketing communications if you 
              have opted in to receive them.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in mb-6 stagger-3">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Data Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or 
              destruction. This includes encryption, secure servers, and regular security audits.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in stagger-4">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at 
              privacy@admybrand.com or through our support channels.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}