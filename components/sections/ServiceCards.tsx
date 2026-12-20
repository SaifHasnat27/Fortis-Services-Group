import React from 'react';
import Link from 'next/link';
import Reveal from '@/components/animations/Reveal';
import { Snowflake, Building2, Zap, Droplets, AirVent, Hammer, CheckCircle2 } from 'lucide-react';
import Card, { CardGrid } from '@/components/ui/Cards';
import { services } from '@/lib/servicesData';
import type { LucideIcon } from 'lucide-react';


// ─── Icon Map ────────────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
    Snowflake, Building2, Zap, Droplets, AirVent, Hammer,
};

export default function ServiceCards({ cardClassName = 'bg-base' }: { cardClassName?: string }) {
    return (
        <CardGrid>
            {services.map((service, index) => {
                const Icon = iconMap[service.iconName];
                return (
                        <Reveal key={service.id} index={index} className="h-full">
                        <Card hover="3d" className={`${cardClassName} h-full flex flex-col`}>
                            {/* Service icon — teal */}
                            <div className="icon-wrapper text-[var(--color-accent)] mb-7 transition-transform duration-[var(--transition-base)] origin-left">
                                {Icon && <Icon aria-hidden="true" className="w-8 h-8 stroke-1" />}
                            </div>

                            {/* Service name */}
                            <h3 className="text-heading-sm mb-3 text-left">
                                {service.name}
                            </h3>

                            {/* Short description */}
                            <p className="text-[var(--text-secondary)] font-light text-body-md mb-7 text-left">
                                {service.shortDesc}
                            </p>

                            {/* Service Features */}
                            <p className="text-label-sm font-medium uppercase text-[var(--text-primary)] mb-4">
                                Service Features
                            </p>
                            <ul className="space-y-3 mb-7">
                                {service.bullets.map((bullet, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <CheckCircle2
                                            className="w-4 h-4 text-[var(--color-accent)] shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span className="text-[var(--text-secondary)] text-body-sm">
                                            {bullet.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Learn more: mt-auto pins it to the bottom; links to /services?tab= */}
                            <Link
                                href={`/services?tab=${service.id}`}
                                aria-label={`Learn more about ${service.name}`}
                                className="mt-auto inline-flex items-center self-start text-label-sm font-medium uppercase text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors duration-[var(--transition-fast)] border-b md:border-b-2 border-current pb-0.5"
                            >
                                Learn more<span className="sr-only"> about {service.name}</span>
                            </Link>
                        </Card>
                        </Reveal>
                );
            })}
        </CardGrid>
    );
}
