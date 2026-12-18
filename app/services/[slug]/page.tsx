import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Actions, PageHead } from "@/components/Blocks";
import Photo from "@/components/Photo";
import { services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: `${s.name} in Kadi, Gujarat`, description: s.short } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHead title={s.name}>{s.short}</PageHead>
      <section className="wrap section detail">
        <Photo name={s.image} alt={s.alt} priority />
        <div>
          <p className="lead">{s.intro}</p>
          <h2>What we can do</h2>
          <ul className="ticks">{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          <Actions message={`Hello Ayansh GreenCare, I would like to know more about ${s.name}.`} />
        </div>
      </section>
      <section className="tint">
        <div className="wrap section others bare">
          <h2>Other services</h2>
          <ul>{services.filter((x) => x !== s).map((x) => <li key={x.slug}><Link href={`/services/${x.slug}/`}>{x.name}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
