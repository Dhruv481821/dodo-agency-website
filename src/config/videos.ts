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

const monthlyVideos = [
  {
    id: "social-4", name: "Social × 4", price: "₹17,999", videoCount: 4, duration: "Up to 15 seconds each",
    features: ["Animated text and graphics", "One shared layout using your brand assets", "One revision per clip"],
  },
  {
    id: "social-8", name: "Social × 8", price: "₹33,999", videoCount: 8, duration: "Up to 15 seconds each",
    features: ["Animated text and graphics", "Two layouts using your brand assets", "One revision per clip"],
  },
  {
    id: "explainer-2", name: "2D explainer × 2", price: "₹26,999", videoCount: 2, duration: "Up to 30 seconds each",
    features: ["Two storyboards in one visual style", "Up to four illustrated scenes per video", "Two rounds of edits per video"],
  },
];

export const videoPacks = [
  ...singleVideos.map(pack => ({ ...pack, monthly: false })),
  ...monthlyVideos.map(pack => ({ ...pack, monthly: true })),
];

export function videoQuantity(count: number) {
  return `${count} Full HD video${count === 1 ? "" : "s"}`;
}
