import { Suspense } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsQuerySync } from '@/components/ui/Tabs';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Button from '@/components/ui/Button';
import { services } from '@/lib/servicesData';
import PageBanner from '@/components/banners/PageBanner';
import { PAGE_BANNERS } from '@/lib/pageBannerData';
import { buildMetadata } from '@/lib/seo';
import PageSchema from '@/components/seo/PageSchema';

export const metadata = buildMetadata('services');

const VALID_TABS = services.map(s => s.id);

function ServicesContent() {
  return (
    <SectionWrapper>
      <Tabs defaultValue={services[0].id}>
        {/* ?tab=<id> links. Keep it in Suspense: without it the tabs drop out of the static HTML (bad CLS/SEO) */}
        <Suspense fallback={null}>
          <TabsQuerySync values={VALID_TABS} />
        </Suspense>
        <TabsList className="flex justify-start">
          {services.map(s => (
            <TabsTrigger key={s.id} value={s.id}>{s.name}</TabsTrigger>
          ))}
        </TabsList>

        {services.map(s => (
          <TabsContent key={s.id} value={s.id}>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 items-start">
              <div className="relative aspect-[3/4] rounded-[var(--radius-card)] overflow-hidden">
                <Image src={s.image} alt={s.name} fill className="object-cover" />
              </div>
              <div>
                <h2 className="text-heading-lg text-[var(--text-primary)] mb-6">
                  {s.name}
                </h2>
                <div className="mb-8">
                  {s.longDesc.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-[var(--text-secondary)] font-light text-body-md ${idx < s.longDesc.length - 1 ? 'mb-4' : 'mb-6'}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                  <h3 className="text-heading-xs text-[var(--text-primary)] mb-5">
                    Service Features
                  </h3>
                  <ul className="space-y-6 mb-8">
                    {s.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 mt-0.5 text-[var(--color-accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[var(--text-primary)] text-body-md font-medium mb-2">
                            {bullet.text}
                          </p>
                          <p className="text-[var(--text-secondary)] font-light text-body-md">
                            {bullet.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button variant="primary" href="/contact#quote-form">Get a Free Quote</Button>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </SectionWrapper>
  );
}

export default function ServicesPage() {
  return (
    <div className="w-full bg-base-secondary">
      <PageSchema page="services" />
      <PageBanner {...PAGE_BANNERS.services} />
      <ServicesContent />
    </div>
  );
}
