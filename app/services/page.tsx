import type { Metadata } from "next";
import { ClosingCta, PageHead, ServiceCard } from "@/components/Blocks";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Gardening services", description: "Garden AMC, maintenance, landscaping, lawns, plants, pest control and drip irrigation in Kadi, Gujarat." };

export default function Services() {
  return (
    <>
      <PageHead title="Our services">All types of gardening work, from a single clean-up to a complete new garden.</PageHead>
      <section className="wrap section"><h2 className="sr-only">All services</h2><div className="cards">{services.map((s) => <ServiceCard key={s.slug} service={s} />)}</div></section>
      <ClosingCta />
    </>
  );
}
