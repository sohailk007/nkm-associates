import Link from "next/link";

export default function PageHero({ crumb, title, intro, image, imageAlt }: {
  crumb: string; title: string; intro: string; image?: string; imageAlt?: string;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          <p className="crumb"><Link href="/">Home</Link> / {crumb}</p>
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
        {image && <img className="tilt page-hero-img" src={image} alt={imageAlt ?? ""} />}
      </div>
    </section>
  );
}
