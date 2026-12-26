export const videos: {
  channel: { name: string; url: string };
  references: readonly { title: string; youtubeId: string }[];
} = {
  channel: {
    name: "Fox Bit Tales",
    url: "https://www.youtube.com/channel/UCZHIBHknWDIRl5ktu-QhaZg",
  },
  references: [],
};

const singleVideos = [
  {
    id: "social", name: "Social clip", price: "₹1,199", videoCount: 1, duration: "Up to 15 seconds",
    features: ["Text and graphic animation", "Your copy, logo and images", "One layout and one revision"],
  },
  {
    id: "explainer", name: "Custom 2D explainer", price: null, videoCount: 1, duration: "Up to 30 seconds",
    features: ["Storyboard and a style frame", "Up to four illustrated scenes", "Two rounds of edits before export"],
  },
  {
    id: "cinematic", name: "Cinematic 3D", price: "₹35,000", videoCount: 1, duration: "One shot · up to 8 seconds",
    features: ["One supplied, render-ready model", "Lighting, materials and camera motion", "One preview revision before final render"],
  },
];

const monthlyVideos = [
  { videoCount: 5, price: "₹4,999", layouts: "One branded layout" },
  { videoCount: 10, price: "₹8,999", layouts: "Two branded layouts" },
  { videoCount: 20, price: "₹14,999", layouts: "Three branded layouts" },
].map(({ videoCount, price, layouts }) => ({
  id: `social-${videoCount}`,
  name: `Social × ${videoCount}`,
  price,
  videoCount,
  duration: "Up to 15 seconds each",
  features: ["Animated text and graphics", layouts, "One revision per clip"],
}));

export const videoPacks = [
  ...singleVideos.map(pack => ({ ...pack, monthly: false })),
  ...monthlyVideos.map(pack => ({ ...pack, monthly: true })),
];

export function videoQuantity(count: number) {
  return `${count} Full HD video${count === 1 ? "" : "s"}`;
}

export function videoQuote(pack: (typeof videoPacks)[number]) {
  const quantity = videoQuantity(pack.videoCount) + (pack.monthly ? " per month" : "");
  const rate = pack.price ? `from ${pack.price}${pack.monthly ? "/month" : ""}` : "custom quote";
  return `Video package: ${pack.name} (${quantity}, ${pack.duration}, ${rate})`;
}
