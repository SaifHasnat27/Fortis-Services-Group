/* ---- SEO page register: key = parent id from lib/servicesData.ts, no href = not built yet ---- */
export type SeoService = { name: string; href?: string };

export const seoServiceList: Record<string, SeoService[]> = {
  'refrigeration-repairs': [
    { name: 'Cool Room Repairs', href: '/cool-room-repairs-sydney' },
    { name: 'Commercial Refrigeration Repairs', href: '/refrigeration-repairs-sydney' },
    { name: 'Commercial Fridge Repairs', href: '/commercial-fridge-repairs-sydney' },
    { name: 'Ice Machine Repairs', href: '/ice-machine-repairs-sydney' },
    { name: 'Cool Room Installation', href: '/cool-room-installation-sydney' },
  ],
  'commercial-property-maintenance': [
    { name: 'Commercial Property Maintenance', href: '/property-maintenance-sydney' },
    { name: 'Facilities Management', href: '/facilities-management-sydney' },
    { name: 'Building Maintenance', href: '/building-maintenance-sydney' },
  ],
  'electrical-services': [
    { name: 'Electrical Services', href: '/electrician-sydney' },
    { name: 'Commercial Electrician', href: '/commercial-electrician-sydney' },
    { name: 'Emergency Electrician', href: '/emergency-electrician-sydney' },
    { name: 'Level 2 Electrician', href: '/level-2-electrician-sydney' },
    { name: 'Switchboard Upgrades', href: '/switchboard-upgrades-sydney' },
    { name: 'Lighting Installation', href: '/lighting-installation-sydney' },
    { name: 'EV Charger Installation', href: '/ev-charger-installation-sydney' },
  ],
  'plumbing-services': [
    { name: 'Plumbing Services', href: '/plumber-sydney' },
    { name: 'Commercial Plumber', href: '/commercial-plumber-sydney' },
    { name: 'Emergency Plumber', href: '/emergency-plumber-sydney' },
    { name: 'Blocked Drain Plumber', href: '/blocked-drain-plumber-sydney' },
    { name: 'Hot Water System Repairs', href: '/hot-water-system-repairs-sydney' },
    { name: 'Water Leak Detection', href: '/water-leak-detection-sydney' },
    { name: 'Pipe Relining', href: '/pipe-relining-sydney' },
    { name: 'Gas Plumber', href: '/gas-plumber-sydney' },
  ],
  'air-conditioning-repairs': [
    { name: 'Air Conditioning Repairs', href: '/air-conditioning-repairs-sydney' },
    { name: 'Air Conditioning Servicing', href: '/air-conditioning-servicing-sydney' },
    { name: 'Commercial Air Conditioning', href: '/commercial-air-conditioning-sydney' },
    { name: 'Emergency Air Conditioning Repair', href: '/emergency-air-conditioning-repair-sydney' },
  ],
};
