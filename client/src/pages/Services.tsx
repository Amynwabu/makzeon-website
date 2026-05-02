import SectionHero from "@/components/ui/SectionHero";
import ServiceSection from "@/components/ui/ServiceSection";
import CTABanner from "@/components/ui/CTABanner";
import { services, assets } from "@/lib/data";

export default function Services() {
  return <>
    <SectionHero title="Our Services" subtitle="Integrated solutions across energy, AI, and project delivery." image={assets.hero} compact />
    <section className="section space-y-14">{services.map((service, index) => <ServiceSection key={service.title} {...service} reverse={index % 2 === 1} />)}</section>
    <CTABanner />
  </>;
}
