/**
 * Footer01 - Multi-Column Footer
 * Classic layout with logo, multiple link columns, and social media
 * 
 * CUSTOMIZABLE MARKERS:
 * - Best VPN Services: Site name (string)
 * - Discover and purchase top-rated VPN services through our expert comparisons and reviews.: Site tagline/description (string)
 * - __COLUMNS__: Footer link columns (array of {title, links})
 * - __SOCIAL_LINKS__: Social media links (object: {facebook, twitter, instagram, linkedin})
 */

import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface G776daProps {
  siteName?: string;
  siteDescription?: string;
  logoSrc?: string;
  columns?: Array<{
    title: string;
    links: Array<{
      label: string;
      href: string;
    }>;
  }>;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

function G776da({
  siteName = "Best VPN Services",
  siteDescription = "Discover and purchase top-rated VPN services through our expert comparisons and reviews.",
  logoSrc = "https://imagedelivery.net/W0Tyu0H3jD0178dqoxnJSA/b8581fc9-219c-4794-9c07-e431edee7e00/public",
  columns = [
    { title: "Explore", links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Journal", href: "/journal" }
  ] },
    { title: "Support", links: [
    { label: "Contact Us", href: "/contact" }
  ] }
  ],
  socialLinks = { facebook: "https://www.facebook.com/BestVPNs", twitter: "https://www.twitter.com/BestVPNs", instagram: "https://www.instagram.com/BestVPNs", linkedin: "https://www.linkedin.com/company/BestVPNs" },
}: G776daProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-primary/10 bg-gradient-to-br from-muted/30 via-background to-secondary/5">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2">
            <a href="/" className="flex items-center space-x-2 mb-4">
              {logoSrc ? (
                <img 
                  src={logoSrc} 
                  alt={`${siteName} logo`} 
                  className="h-[10.5rem] w-auto object-contain"
                />
              ) : (
                <>
                  <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">
                      {siteName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-bold text-xl">{siteName}</span>
                </>
              )}
            </a>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              {siteDescription}
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-3">
              {socialLinks.facebook && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.twitter && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.instagram && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.linkedin && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Link Columns */}
          {columns.map((column) => (
            <div key={column.title} className="col-span-1 md:col-span-1">
              <h3 className="font-semibold text-sm mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {siteName}. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default G776da;
