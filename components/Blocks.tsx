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
    </section>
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
