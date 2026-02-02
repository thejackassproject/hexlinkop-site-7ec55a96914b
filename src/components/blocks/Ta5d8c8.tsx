/**
 * Accordion01 - Simple FAQ Accordion
 * Clean and minimal accordion for FAQs, perfect for any type of content
 * 
 * CUSTOMIZABLE MARKERS:
 * - Answers to Common VPN Queries: Section title (string)
 * - FAQ: Section subtitle (string)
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

interface Accordion01Props {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function Ta5d8c8({
  title = "Answers to Common VPN Queries",
  subtitle = "FAQ",
  items = [
    { question: "How do I choose the best VPN service?", answer: "We compare top VPNs based on speed, security, pricing, and features. Visit our Services page to see detailed comparisons and find the perfect match." },
    { question: "Is my data secure with VPNs?", answer: "Yes, reputable VPNs use strong encryption to protect your online activity. We highlight services with no-logs policies for maximum privacy." },
    { question: "Can I get a free trial for VPN services?", answer: "Many VPNs offer free trials or money-back guarantees. Check our comparisons to see options with trial periods." }
  ],
}: Accordion01Props) {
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

export default Ta5d8c8;
