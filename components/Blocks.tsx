import Link from "next/link";
import { type Service, site, telLink, whatsapp } from "@/lib/site";
import Icon from "./Icon";
import Photo from "./Photo";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}/`} className="card">
      <Photo name={service.image} alt={service.alt} />
      <h3>{service.name}</h3>
      <p>{service.short}</p>
    </Link>
  );
}

export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="page-head">
      <div className="wrap"><h1>{title}</h1><p>{children}</p></div>
      <Swoosh />
    </section>
  );
}

/** The green and gold ribbon from the Ayansh GreenCare logo. */
export function Swoosh() {
  return (
    <svg className="swoosh" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 30C300 120 620 110 900 60S1300 5 1440 30V110H0Z" fill="#fff" />
      <path d="M0 14C300 112 620 102 900 50S1300-5 1440 20V32C1300 8 1180 18 900 66S300 124 0 32Z" fill="var(--leaf)" />
      <path d="M0 34C300 126 620 112 900 68S1300 10 1440 34V40C1300 18 1180 26 900 75S300 130 0 40Z" fill="var(--gold)" />
    </svg>
  );
}

export function Actions({ message }: { message?: string }) {
  return (
    <div className="actions">
      <a className="btn btn-gold" href={whatsapp(message)}><Icon name="chat" />WhatsApp us</a>
      <a className="btn btn-line" href={telLink}><Icon name="phone" />Call {site.phoneDisplay}</a>
    </div>
  );
}

export function ClosingCta() {
  return (
    <section className="closing">
      <div className="wrap">
        <h2>Let’s make your garden beautiful</h2>
        <p>Send a few photos of your garden and tell us what you have in mind.</p>
        <Actions />
      </div>
    </section>
  );
}
