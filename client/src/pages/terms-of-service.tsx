import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="p-6 texture-noise animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-violet-800 dark:from-white dark:via-blue-200 dark:to-violet-200 bg-clip-text text-transparent mb-2 animate-shimmer">
            Terms of Service
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg font-medium">
            Agreement for using ADmyBRAND Insights
          </p>
        </div>

        <Card className="glass-card texture-noise animate-bounce-in mb-6">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Acceptance of Terms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              By accessing and using ADmyBRAND Insights, you accept and agree to be bound by 
              the terms and provision of this agreement. If you do not agree to these terms, 
              you should not use our services.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in mb-6 stagger-2">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Use License
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Permission is granted to temporarily access and use ADmyBRAND Insights for 
              personal and commercial marketing analytics purposes. This license shall 
              automatically terminate if you violate any of these restrictions.
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-4">
              <li>You may not modify or copy the platform materials</li>
              <li>You may not use the materials for any commercial purpose without authorization</li>
              <li>You may not attempt to reverse engineer any software contained on the platform</li>
              <li>You may not remove any copyright or proprietary notations</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in mb-6 stagger-3">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Service Availability
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We strive to maintain 99.9% uptime for our analytics platform. However, we do not 
              guarantee uninterrupted access and may temporarily suspend the service for 
              maintenance, updates, or unforeseen technical issues.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in mb-6 stagger-4">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Data Responsibility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You are responsible for the accuracy and legality of the marketing data you 
              input into our platform. We are not liable for any decisions made based on 
              the analytics provided by our service.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card texture-noise animate-bounce-in stagger-5">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              For questions regarding these terms, please contact our legal team at 
              legal@admybrand.com or visit our support center.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}