export interface BannerData {
  heading: string;
  subheading: string;
  desktopSrc: string;
  mobileSrc: string;
  imageAlt: string; // describe the photo, never repeat the h1
}

export const PAGE_BANNERS: Record<string, BannerData> = {
  about: {
    heading: "Fortis Services Group",
    subheading: "With over 20 years of industry experience, we help businesses stay operational and compliant by delivering expert refrigeration repairs and property maintenance services across Sydney and surrounds.",
    desktopSrc: "/images/pageBanner/about.webp",
    mobileSrc: "/images/pageBanner/about-mobile.webp",
    imageAlt: "Fortis Services Group maintenance technicians on site at a commercial property",
  },
  services: {
    heading: "Property Maintenance & Refrigeration Repair Services",
    subheading: "Licensed technicians on call 24/7 across Sydney for refrigeration repairs, property maintenance and every other trade your business needs to keep running smoothly.",
    desktopSrc: "/images/pageBanner/services.webp",
    mobileSrc: "/images/pageBanner/services-mobile.webp",
    imageAlt: "Technician carrying out electrical and building maintenance work",
  },
  contact: {
    heading: "Get in Touch With Our Team",
    subheading: "Whether you need a free quote, a repair or ongoing maintenance, our helpdesk is available 24/7 for businesses across Sydney and surrounding regions.",
    desktopSrc: "/images/pageBanner/contact.webp",
    mobileSrc: "/images/pageBanner/contact-mobile.webp",
    imageAlt: "Fortis Services Group helpdesk team taking a maintenance request",
  },
  areasServed: {
    heading: "Service Areas Across Sydney & Surrounds",
    subheading: "Proudly providing refrigeration repairs and property maintenance services to businesses across Sydney, Wollongong, the Central Coast and surrounding regions.",
    desktopSrc: "/images/pageBanner/areas.webp",
    mobileSrc: "/images/pageBanner/areas-mobile.webp",
    imageAlt: "Aerial view of the Sydney region serviced by Fortis Services Group",
  },
};