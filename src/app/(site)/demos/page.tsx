import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata = {
  title: "Website demos",
  description: "Try Dodo’s live salon, restaurant and gym website demos.",
  alternates: { canonical: "/demos" },
};

const demos = [
  { id: "salon", name: "Auréa", category: "Salon", detail: "Explore treatments and try the booking flow." },
  { id: "restaurant", name: "Casa Oliva", category: "Restaurant", detail: "Browse the menu and plan a dinner reservation." },
  { id: "gym", name: "FORM / 09", category: "Gym", detail: "Compare memberships and explore training options." },
];

export default function DemosPage() {
  return (
    <section className="container-x py-14 sm:py-20">
      <p className="eyebrow">Interactive previews</p>
      <h1 className="display mt-4">Website demos</h1>
      <p className="lede mt-5">Pick a business to try its website in a new tab. Bookings are simulated.</p>
      <div className="my-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {demos.map(({ id, name, category, detail }) => (
          <a key={id} className="card group flex flex-col overflow-hidden" href={`/demos/${id}.html`} target="_blank" rel="noopener noreferrer">
            <div className="overflow-hidden">
              <Image src={`/demos/${id}.webp`} alt="" width={1366} height={820} unoptimized
                className="w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow">{category}</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">{name}</h2>
              <p className="mb-6 mt-2 text-muted">{detail}</p>
              <span className="mt-auto font-bold group-hover:underline">Open demo ↗</span>
            </div>
          </a>
        ))}
      </div>
      <ButtonLink href="/contact">Discuss my website</ButtonLink>
    </section>
  );
}
