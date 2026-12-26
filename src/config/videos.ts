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

export const videoPacks = [
  {
    id: "social", name: "Social clip", price: "₹4,999", videoCount: 1, duration: "Up to 15 seconds",
    features: ["Text and graphic animation", "Your copy, logo and images", "One layout and one revision"],
  },
  {
    id: "explainer", name: "2D explainer", price: "₹14,999", videoCount: 1, duration: "Up to 30 seconds",
    features: ["Storyboard and a style frame", "Up to four illustrated scenes", "Two rounds of edits before export"],
  },
  {
    id: "cinematic", name: "Cinematic 3D", price: "₹35,000", videoCount: 1, duration: "One shot · up to 8 seconds",
    features: ["One supplied, render-ready model", "Lighting, materials and camera motion", "One preview revision before final render"],
  },
];

export function videoQuantity(count: number) {
  return `${count} Full HD video${count === 1 ? "" : "s"}`;
}
