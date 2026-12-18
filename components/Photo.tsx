import Image from "next/image";

export default function Photo({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  const [width, height] = name === "hero" ? [1600, 1200] : [1000, 750];
  return <Image src={`/images/${name}.webp`} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />;
}
