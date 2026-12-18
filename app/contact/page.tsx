import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import Icon from "@/components/Icon";
import QuoteForm from "@/components/QuoteForm";
import { site, telLink, whatsapp } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Call or WhatsApp ${site.owner} on ${site.phone} for gardening work in ${site.place}.` };

export default function Contact() {
  return (
    <>
      <PageHead title="Talk to us about your garden">Call, send a WhatsApp message, or fill in the form to get a quote.</PageHead>
      <section className="wrap section contact">
        <div>
          <h2>{site.owner}</h2>
          <a className="contact-line" href={telLink}><Icon name="phone" />{site.phoneDisplay}</a>
          <a className="contact-line" href={whatsapp()}><Icon name="chat" />Chat on WhatsApp</a>
          <a className="contact-line" href="https://www.google.com/maps/search/?api=1&query=Kadi%2C%20Gujarat"><Icon name="pin" />{site.place}</a>
        </div>
        <div><h2>Get a quote</h2><QuoteForm /></div>
      </section>
    </>
  );
}
