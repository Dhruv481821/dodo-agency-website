import { Icon, type IconName } from "@/components/Icon";
import { siteConfig } from "@/config/site";

const principles: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Business goals first", text: "Every project starts with what the site needs to do for you." },
  { icon: "pen", title: "Design with intent", text: "Layout and content are chosen for your audience, then checked on real screen sizes." },
  { icon: "code", title: "Code you can maintain", text: "Conventional tools such as Next.js and TypeScript, so the site stays easy to change." },
  { icon: "shield", title: "Honest delivery", text: "Clear scope, plain-language updates and no inflated claims." },
];

export function StudioSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="section bg-tint/60">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow">The studio</p>
          <h2 id="studio-title" className="h2 mt-4">
            One developer, working directly with you.
          </h2>
          <p className="mt-5 max-w-md text-[1.02rem] text-muted">
            {siteConfig.name} is an independent web development studio
            {siteConfig.ownerName ? (
              <>
                {" "}
                run by <strong className="font-semibold text-fg">{siteConfig.ownerName}</strong>
              </>
            ) : null}
            . You talk to the person building your site, with no account manager in between.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <div className="card p-5 sm:p-8">
            <ul className="grid gap-6 sm:grid-cols-2">
              {principles.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="icon-tile">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-fg">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
