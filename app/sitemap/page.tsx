import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import Card, { CardGrid } from "@/components/ui/Cards";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/constants";
import PageSchema from "@/components/seo/PageSchema";
import { services } from "@/lib/servicesData";
import { seoServiceList } from "@/content/seoServiceList";

export const metadata = buildMetadata("sitemap");

/* ---- Groups: main pages, then every SEO page from the register ---- */
const groups = [
  {
    title: BUSINESS.name,
    links: [
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "About Us", href: "/about" },
      { name: "Areas Served", href: "/areas-served" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/policy" },
      { name: "Terms & Conditions", href: "/terms" },
    ],
  },
  ...Object.entries(seoServiceList).map(([id, list]) => ({
    title: services.find((s) => s.id === id)?.name ?? id,
    links: list.filter((l) => l.href).map((l) => ({ name: l.name, href: l.href! })),
  })),
];

export default function SitemapPage() {
  return (
    <div className="bg-base-secondary min-h-screen">
      <PageSchema page="sitemap" />
      <SectionWrapper size="lg">
        <SectionHeader as="h1" title="Sitemap" />

        <CardGrid cols={3} className="mt-10">
          {groups.map((group) => (
            <Card key={group.title} size="lg" className="h-full">
              <h2 className="text-heading-xs text-[var(--text-primary)] mb-4">{group.title}</h2>
              <ul className="flex flex-col gap-3 text-body-md text-[var(--text-secondary)]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-[var(--text-accent)] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </CardGrid>
      </SectionWrapper>
    </div>
  );
}
