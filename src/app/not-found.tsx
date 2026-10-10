import type { Metadata } from "next";
import { Robot404 } from "@/components/Robot404";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/**
 * Deliberately minimal, as designed: robot, large "404" and "Oops! Page not found."
 * It lives outside the (site) route group, so there is no header, footer or navigation here.
 */
export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50rem_20rem_at_60%_100%,rgb(31_92_255/0.12),transparent_70%)]"
      />
      <div className="relative flex w-full max-w-5xl flex-col items-center gap-6 md:flex-row md:gap-10">
        <Robot404 className="h-auto w-56 shrink-0 sm:w-72 md:w-80" />
        <div className="text-center md:text-left">
          <p
            aria-hidden="true"
            className="bg-gradient-to-b from-[#3b7bff] to-[#1239c9] bg-clip-text text-[clamp(6rem,22vw,13rem)] font-black leading-[0.9] tracking-[-0.06em] text-transparent drop-shadow-[0_18px_24px_rgb(31_92_255/0.28)]"
          >
            404
          </p>
          <h1 className="mt-2 text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-fg">
            <span className="sr-only">404. </span>
            Oops!
            <br />
            Page not <span className="text-accent">found.</span>
          </h1>
        </div>
      </div>
    </main>
  );
}
