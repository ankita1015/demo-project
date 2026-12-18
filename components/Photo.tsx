import Image from "next/image";

export default function Photo({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  return <Image src={`/images/${name}.webp`} alt={alt} width={1000} height={750} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />;
}
