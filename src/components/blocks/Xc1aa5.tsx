/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - VPN Essentials Explained: Section title (string)
 * - Frequently Asked Questions: Section subtitle (string)
 * - __ITEMS__: Accordion items (array of {question, answer})
 */

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface AccordionItem {
  question: string;
  answer: string;
}

interface Xc1aa5Props {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function Xc1aa5({
  title = "VPN Essentials Explained",
  subtitle = "Frequently Asked Questions",
  items = [
    { question: "Why should I use a VPN?", answer: "A VPN encrypts your internet connection, hiding your IP address and protecting your data from hackers, ISPs, and trackers. Our comparisons highlight VPNs that offer the strongest security." },
    { question: "How do you compare VPN services?", answer: "We evaluate VPNs based on speed, security features, server locations, ease of use, and pricing. Check our /journal for in-depth reviews and rankings." },
    { question: "Are VPNs legal?", answer: "Yes, VPNs are legal in most countries for privacy and security. However, always check local laws. Our services focus on legitimate, top-performing providers." },
    { question: "What makes a VPN the 'best'?", answer: "The best VPNs offer fast speeds, robust encryption, a no-logs policy, and global server coverage. We compare options to match your streaming or browsing needs." }
  ],
}: Xc1aa5Props) {
  return (
    <section className="py-16 px-6 lg:py-24">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="text-lg font-medium">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default Xc1aa5;
