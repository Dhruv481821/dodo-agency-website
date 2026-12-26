import { videos } from "@/config/videos";
import { VideoStudio } from "@/components/VideoStudio";
import "./videos.css";

export const metadata = {
  title: "Animated videos & cinematic 3D",
  description: "Explore 99 visual styles, compare animation packages and request a custom video from Dodo Agency.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <div className="film">
      <VideoStudio />
      {videos.references.length > 0 && (
        <section className="container-x pb-12">
          <h2 className="h2">Video references</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {videos.references.map(({ title, youtubeId }) => (
              <iframe key={youtubeId} title={title} loading="lazy" allowFullScreen className="aspect-video w-full rounded-2xl"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
