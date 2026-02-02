/**
 * CTA (Call-to-Action) Block - Promotional section with button
 * Template for AI customization with markers
 * 
 * CUSTOMIZABLE MARKERS:
 * - Ready to Secure Your Online World?: Main CTA heading (string)
 * - Join thousands of users who trust our VPN comparisons. Sign up now for top-rated services and unbeatable privacy.: CTA description text (string)
 * - Get Started Today: Primary CTA button text (string)
 * - /services: Primary CTA button link (string)
 * - Contact Us: Optional secondary button text (string)
 * - /contact: Optional secondary button link (string)
 */

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Eff7cProps {
  heading?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  variant?: 'default' | 'gradient' | 'minimal';
}

function Eff7c({
  heading = "Ready to Secure Your Online World?",
  description = "Join thousands of users who trust our VPN comparisons. Sign up now for top-rated services and unbeatable privacy.",
  ctaText = "Get Started Today",
  ctaLink = "/services",
  secondaryCtaText = "Contact Us",
  secondaryCtaLink = "/contact",
  variant = 'gradient'
}: Eff7cProps) {
  const variants = {
    default: 'bg-primary text-primary-foreground',
    gradient: 'bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground',
    minimal: 'bg-muted border-2 border-primary'
  };

  return (
    <section className={`py-20 px-4 ${variants[variant]}`}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          {heading}
        </h2>
        <p className="text-xl md:text-2xl mb-10 opacity-90">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant={variant === 'minimal' ? 'default' : 'secondary'}
            className="text-lg px-8 py-6"
          >
            <a href={ctaLink} className="flex items-center gap-2">
              {ctaText}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          {secondaryCtaText && secondaryCtaText !== "Contact Us" && (
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 bg-transparent border-2"
            >
              <a href={secondaryCtaLink}>{secondaryCtaText}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Eff7c;
