import React from 'react';
import Reveal from '@/components/animations/Reveal';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';
import Card, { CardGrid } from '@/components/ui/Cards';

// Card flow: icon → title → detail (the actual number / email / channel) → link.
const contacts = [
  {
    name: "Call",
    detail: BUSINESS.phone,
    icon: <Phone aria-hidden="true" className="w-8 h-8 stroke-1" />,
    href: `tel:${BUSINESS.phoneRaw}`,
  },
  {
    name: "Email",
    detail: BUSINESS.email,
    icon: <Mail aria-hidden="true" className="w-8 h-8 stroke-1" />,
    href: `mailto:${BUSINESS.email}`,
  },
  {
    name: "WhatsApp",
    detail: "Text Online",
    icon: <MessageCircle aria-hidden="true" className="w-8 h-8 stroke-1" />,
    href: BUSINESS.whatsappLink,
  },
];

export default function QuickContact({ cardClassName = 'bg-base' }: { cardClassName?: string }) {
  return (
    <CardGrid className="mt-12">
      {/* Per-card reveal, matching ServiceCards */}
      {contacts.map((contact, index) => (
          <Reveal key={contact.name} index={index} className="h-full">
            <a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full"
            >
              <Card hover="3d" className={`${cardClassName} h-full flex flex-col`}>
              {/* Icon + title on one row */}
              <div className="flex items-center gap-4">
                <div className="icon-wrapper text-[var(--text-primary)] shrink-0 transition-transform duration-[var(--transition-base)] origin-left">
                  {contact.icon}
                </div>
                <h3 className="text-[var(--text-primary)] text-heading-sm text-left">
                  {contact.name}
                </h3>
              </div>

              {/* Detail: close to its title (8px) so they read as one pair; softer than the title */}
              <p className="mt-7 text-[var(--text-secondary)] text-body-lg text-left break-words">
                {contact.detail}
              </p>
              {/* mt-auto keeps the link aligned at the bottom across cards */}
              <div className="mt-auto pt-7">
                <span className="inline-flex items-center text-label-sm font-medium uppercase text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors duration-[var(--transition-fast)] border-b md:border-b-2 border-current pb-0.5">
                  Contact now
                </span>
              </div>
              </Card>
            </a>
          </Reveal>
      ))}
    </CardGrid>
  );
}
