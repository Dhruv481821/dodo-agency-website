import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="call-band missing">
      <div>
        <Link className="studio-word" href="/">dodo</Link>
        <h1 className="display">404<span className="accent">.</span></h1>
        <p className="lede">Looks like this page went extinct.</p>
        <Link className="btn btn-primary" href="/">Back home ↗</Link>
      </div>
      <Image src="/dodo.webp" width={1254} height={1254} alt="" unoptimized />
    </main>
  );
}
