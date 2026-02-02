/**
 * Pricing01 - Three-Tier Pricing
 * Classic 3-column pricing table with feature lists and popular badge
 * 
 * CUSTOMIZABLE MARKERS:
 * - Select Your Ideal VPN Plan: Section heading (string)
 * - All plans include our exclusive comparisons and expert reviews to ensure you get the best VPN for your needs. Cancel anytime.: Section description (string)
 * - __PLANS__: Pricing plans (array of {name, price, period, description, features, highlighted?, ctaText?})
 */

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
}

interface Pricing01Props {
  heading?: string;
  description?: string;
  plans?: PricingPlan[];
}

function O9439a({
  heading = "Select Your Ideal VPN Plan",
  description = "All plans include our exclusive comparisons and expert reviews to ensure you get the best VPN for your needs. Cancel anytime.",
  plans = [
    { name: "Basic Plan", price: "$5.99/month", features: ["Up to 2 devices", "500+ servers worldwide", "Basic encryption", "24/7 support"], popular: false },
    { name: "Pro Plan", price: "$9.99/month", features: ["Up to 5 devices", "1000+ servers worldwide", "Advanced encryption & kill switch", "No-log policy", "Priority support"], popular: true },
    { name: "Premium Plan", price: "$14.99/month", features: ["Unlimited devices", "2000+ servers worldwide", "Military-grade encryption", "Dedicated IP", "Streaming & torrenting optimized"], popular: false }
  ],
}: Pricing01Props) {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {heading}
          </h2>
          {description && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.highlighted ? 'border-primary border-4 shadow-xl scale-105' : 'border-2'}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                >
                  {plan.ctaText || "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default O9439a;
