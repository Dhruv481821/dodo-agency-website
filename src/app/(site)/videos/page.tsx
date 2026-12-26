import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { videos } from "@/config/videos";

export const metadata = {
  title: "Animated videos",
  description: "Commission a custom animated video for your business, from storyboard to final edit.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <>
      <PageHero art="studio" eyebrow="Dodo animation studio" title="Animated videos"
        description={<>
          I create animated videos for businesses. Bring a rough idea or a finished script and I’ll turn it into a storyboard, then animate and edit the final cut.
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <ButtonLink href="/contact?service=animated-video#inquiry">Request a video</ButtonLink>
            <a href={videos.channel.url} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-fg">
              <svg aria-hidden="true" width="36" height="26" viewBox="0 0 36 26">
                <rect width="36" height="26" rx="7" fill="#f03" />
                <path d="M15 7.5 25 13 15 18.5Z" fill="white" />
              </svg>
              <span>
                <span className="block text-base font-bold group-hover:underline">
                  {videos.channel.name} <span className="sr-only">on YouTube</span>↗
                </span>
                <span className="block text-sm">Made by Dodo Agency</span>
              </span>
            </a>
          </div>
        </>}
      />
      {videos.types.length > 0 && (
        <section className="container-x pt-12">
          <h2 className="h2">Video styles</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {videos.types.map(type => <li className="rounded-full border px-5 py-2" key={type}>{type}</li>)}
          </ul>
        </section>
      )}
      {videos.references.length > 0 && (
        <section className="container-x pt-12">
          <h2 className="h2">Video references</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {videos.references.map(({ title, youtubeId }) => (
              <iframe key={youtubeId} title={title} loading="lazy" allowFullScreen className="aspect-video w-full rounded-2xl"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} />
            ))}
          </div>
        </section>
      )}
      <section className="container-x py-16">
        <h2 className="h2">What to include in your brief</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["The message", "Who will watch your video? What should they remember when it ends?"],
            ["The format", "Tell me where you’ll post it, the length you have in mind and your deadline."],
            ["The look", "Share a reference you like and tell me what caught your eye, from the colours to the pace."],
          ].map(([title, text], index) => (
            <li className="border-t pt-5" key={title}>
              <span className="eyebrow">0{index + 1}</span>
              <h3 className="my-2 text-2xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
