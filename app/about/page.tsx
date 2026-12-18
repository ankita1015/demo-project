import type { Metadata } from "next";
import { ClosingCta, PageHead } from "@/components/Blocks";
import Photo from "@/components/Photo";
import { reasons, site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: `${site.name} is a gardening and landscaping business run by ${site.owner} in ${site.place}.` };

export default function About() {
  return (
    <>
      <PageHead title="Your garden, our care">{site.name} is a gardening business based in {site.place}.</PageHead>
      <section className="wrap section detail">
        <Photo name="maintenance" alt="Hand pruning a leafy plant with secateurs" priority />
        <div>
          <p className="lead">We build gardens, and we look after them.</p>
          <p>Kishan Patel and the team handle the whole garden: the soil, the lawn, the plants, the watering and the regular care that keeps it all growing.</p>
          <p>That means one number to call, whether you want a new garden, a yearly maintenance contract, or help with a plant that isn’t doing well.</p>
        </div>
      </section>
      <section className="wrap section flush reasons">
        <h2>What you can expect</h2>
        <dl>{reasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <ClosingCta />
    </>
  );
}
