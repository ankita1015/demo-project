import Link from "next/link";
import { Actions, ClosingCta, ServiceCard, Swoosh } from "@/components/Blocks";
import Photo from "@/components/Photo";
import { faqs, gallery, reasons, services } from "@/lib/site";

const featured = ["landscaping", "garden-development", "lawn-development", "garden-maintenance", "plant-supply", "drip-irrigation"];

const steps = [
  ["Tell us about the garden", "Call or WhatsApp with your location and a few photos."],
  ["We look and advise", "We discuss the space, the sunlight, the water and what you want from it."],
  ["You approve the price", "You know the work and the cost before anything starts."],
  ["We do the work", "Then keep it healthy with an AMC, if you would like one."],
];

export default function Home() {
  const main = featured.map((slug) => services.find((s) => s.slug === slug)!);
  const others = services.filter((s) => !featured.includes(s.slug));
  return (
    <>
      <section className="hero">
        <Photo name="hero" alt="Garden with a round flower bed, green lawn and white pergola" priority />
        <div className="wrap hero-text">
          <h1>A greener garden, cared for all year</h1>
          <p>Garden design, planting, lawns and maintenance for homes and businesses in Kadi, Gujarat.</p>
          <Actions />
        </div>
        <Swoosh />
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Complete gardening solutions</h2>
          <p>From bare ground to a finished garden, and everything it needs afterwards.</p>
        </div>
        <div className="cards">{main.map((s) => <ServiceCard key={s.slug} service={s} />)}</div>
        <div className="others">
          <h3>We also offer</h3>
          <ul>{others.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>)}</ul>
        </div>
      </section>

      <section className="amc">
        <div className="wrap amc-grid">
          <Photo name="amc" alt="Gardener tending a tall green hedge" />
          <div>
            <h2>One contract. A full year of garden care.</h2>
            <p>With a Garden AMC (Annual Maintenance Contract), we visit regularly to mow, trim, feed and check your plants, so you don’t have to arrange it each time.</p>
            <Link className="btn btn-gold" href="/services/garden-amc/">See what the AMC covers</Link>
          </div>
        </div>
      </section>

      <section className="wrap section reasons">
        <h2>Why choose Ayansh GreenCare</h2>
        <dl>{reasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <section className="wrap section flush">
        <div className="section-head">
          <h2>Ideas for your garden</h2>
          <p>Show us a style you like and we will talk about what would work in your space.</p>
        </div>
        <div className="strip">
          {gallery.slice(0, 4).map((g) => <figure key={g.image}><Photo name={g.image} alt={g.alt} /><figcaption>{g.label}</figcaption></figure>)}
        </div>
        <Link className="text-link" href="/gallery/">See more garden ideas</Link>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>How it works</h2>
          <ol className="steps">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="wrap section faq">
        <h2>Common questions</h2>
        <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <ClosingCta />
    </>
  );
}
