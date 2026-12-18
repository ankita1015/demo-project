import type { Metadata } from "next";
import { ClosingCta, PageHead } from "@/components/Blocks";
import Photo from "@/components/Photo";
import { gallery } from "@/lib/site";

export const metadata: Metadata = { title: "Garden ideas", description: "Garden, lawn, path and planting ideas for your home or business." };

export default function Gallery() {
  return (
    <>
      <PageHead title="Garden ideas">Lawns, paths, borders and seating to help you picture your own space. These are inspiration photos.</PageHead>
      <section className="wrap section gallery">
        {gallery.map((g) => <figure key={g.image}><Photo name={g.image} alt={g.alt} /><figcaption>{g.label}</figcaption></figure>)}
      </section>
      <ClosingCta />
    </>
  );
}
