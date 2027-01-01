import Image from 'next/image';

export interface Foto { src: string; alt: string; pie: string }

export default function PhotoGrid({ fotos }: { fotos: Foto[] }) {
  return (
    <div className="photo-grid">
      {fotos.map(f => (
        <figure key={f.src} className="photo-card">
          <Image src={f.src} alt={f.alt} width={1200} height={900} sizes="(max-width: 720px) 100vw, 360px" />
          <figcaption>{f.pie}</figcaption>
        </figure>
      ))}
    </div>
  );
}
