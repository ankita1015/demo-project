import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Noto_Sans, Source_Serif_4 } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import { services, site, telLink, whatsapp } from "@/lib/site";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--serif", display: "swap" });
const sans = Noto_Sans({ subsets: ["latin"], variable: "--sans", display: "swap" });
const script = Kaushan_Script({ weight: "400", subsets: ["latin"], variable: "--script", display: "swap" });

const description = "Garden AMC, maintenance, landscaping, lawn development, plant supply, pest control and drip irrigation in Kadi, Gujarat. Call Kishan Patel on 6355272037.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Gardening and landscaping in Kadi, Gujarat`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#06391f" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description,
  url: site.url,
  telephone: `+91${site.phone}`,
  image: `${site.url}/og.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Kadi", addressRegion: "Gujarat", addressCountry: "IN" },
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      {/* Browser extensions such as Grammarly add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="quick" role="group" aria-label="Quick contact">
          <a className="quick-call" href={telLink}><Icon name="phone" />Call</a>
          <a className="quick-chat" href={whatsapp()}><Icon name="chat" />WhatsApp</a>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
