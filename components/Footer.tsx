import Image from "next/image";
import Link from "next/link";
import { services, site, telLink, whatsapp } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image className="footer-logo" src="/logo.webp" alt={site.name} width={1015} height={399} />
          <p>Complete gardening solutions from {site.place}.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul className="footer-services">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>{site.owner}</li>
            <li><a href={telLink}>{site.phoneDisplay}</a></li>
            <li><a href={whatsapp()}>WhatsApp</a></li>
            <li>{site.place}</li>
          </ul>
        </div>
      </div>
      <p className="wrap copyright">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
