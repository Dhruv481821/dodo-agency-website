import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function StudioSection() {
  return (
    <section id="studio" className="studio-intro" aria-labelledby="studio-title">
      <div>
        <p className="eyebrow">Behind Dodo</p>
        <h2 id="studio-title">Hi, I’m<br/>{siteConfig.ownerName}.</h2>
        <p>I design and build your website myself. From the first sketch to the day it goes live, you’ll talk directly to me.</p>
        <Link className="btn btn-primary" href="/about">Meet the studio ↗</Link>
      </div>
      <Image src="/dodo-studio.webp" alt="Dodo at work in round glasses, typing on a laptop" width={1254} height={1254} unoptimized />
    </section>
  );
}
