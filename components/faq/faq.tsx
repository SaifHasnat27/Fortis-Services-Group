"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TextWithLinks from "@/components/ui/TextWithLinks";
export type FAQItem = { q: string; a: string };

/* ---- FAQ: each page passes its own items. Answers support [label](/url) links ---- */
export default function FAQSection({
    title = "Frequently Asked Questions",
    items,
    className = "max-w-3xl",
}: {
    title?: string;
    items: FAQItem[];
    className?: string;
}) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) =>
        setOpenIndex(openIndex === index ? null : index);

    return (
        <div className={className}>
            {title && <SectionHeader title={title} />}

            <dl className="divide-y divide-[var(--border)]">
                {items.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                        <div key={idx} className="py-6 first:pt-0 last:pb-0">
                            <dt>
                                <button
                                    onClick={() => toggle(idx)}
                                    className="w-full flex justify-between items-center text-left gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] group"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-body-md font-medium text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors duration-[var(--transition-fast)]">
                                        {faq.q}
                                    </span>
                                    <span className="shrink-0">
                                        <Plus
                                            className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-[var(--transition-base)] ${isOpen ? "rotate-45" : ""}`}
                                            aria-hidden="true"
                                        />
                                    </span>
                                </button>
                            </dt>

                            <dd
                                className="overflow-hidden transition-all duration-[var(--transition-base)] ease-out"
                                style={{
                                    maxHeight: isOpen ? "500px" : "0px",
                                    opacity: isOpen ? 1 : 0,
                                }}
                            >
                                <p className="pt-4 text-[var(--text-secondary)] font-light text-body-md">
                                    <TextWithLinks text={faq.a} />
                                </p>
                            </dd>
                        </div>
                    );
                })}
            </dl>
        </div>
    );
}