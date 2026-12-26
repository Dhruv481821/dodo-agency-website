"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ScreeningTunnel } from "./ScreeningTunnel";
import { videoPacks, videoQuantity } from "@/config/videos";
import { galleryUrl, styleImage, videoStyles } from "@/config/video-styles";

const categories = Array.from(new Set(videoStyles.map(style => style.category)));
const batch = 9;
const inquiry = "/contact?service=animated-video";

function PackageGrid({ monthly, choice }: { monthly: boolean; choice: string }) {
  return (
    <div className="film-grid">
      {videoPacks.filter(pack => pack.monthly === monthly).map(pack => (
        <article key={pack.id} className="film-pack" data-pack={pack.id}>
          <h3>{pack.name}</h3>
          <p>{pack.duration}</p>
          <strong>
            {pack.price ? <><small>From </small>{pack.price}</> : <span className="text-3xl tracking-tight">Custom quote</span>}
            {monthly && <span className="text-base font-medium tracking-normal"> / month</span>}
            <span className="mt-1 block text-base font-semibold tracking-normal">
              {videoQuantity(pack.videoCount)} {monthly ? "per month" : "included"}
            </span>
          </strong>
          <ul>{pack.features.map(item => <li key={item}>{item}</li>)}</ul>
          <Link className="film-btn" href={inquiry + "&pack=" + pack.id + (choice ? "&style=" + choice : "") + "#inquiry"}>Request {pack.name} ↗</Link>
        </article>
      ))}
    </div>
  );
}

export function VideoStudio() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(batch);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const results = videoStyles.filter(style => (!category || style.category === category)
    && (style.category + " " + style.name).toLowerCase().includes(query.trim().toLowerCase()));
  const current = results[index];
  const selected = videoStyles.find(item => item.id === choice);
  const move = (by: number) => setIndex((index + by + results.length) % results.length);

  return (
    <>
      <ScreeningTunnel />
      <section id="styles" className="film-section">
        <p className="film-label">01 / Style library</p>
        <h2>Find your look.</h2>
        <p>Open a still to see it up close, watch the original demo or choose a reference for your brief.</p>
        <div className="film-filters">
          <input aria-label="Search styles" type="search" placeholder="Search styles…" value={query}
            onChange={e => { setQuery(e.target.value); setLimit(batch); setIndex(0); }} />
          <select aria-label="Filter styles by category" value={category}
            onChange={e => { setCategory(e.target.value); setLimit(batch); setIndex(0); }}>
            <option value="">All categories ({categories.length})</option>
            {categories.map(name => <option key={name}>{name}</option>)}
          </select>
          <span role="status">{Math.min(limit, results.length)} of {results.length} styles</span>
          {(category || query) && <button onClick={() => { setCategory(""); setQuery(""); setIndex(0); setLimit(batch); }}>Reset</button>}
        </div>
        <div className="film-grid">
          {results.slice(0, limit).map((style, i) => (
            <button className="film-tile" key={style.id} aria-haspopup="dialog"
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <Image alt="" src={styleImage(style.id)} width={960} height={540} unoptimized />
              <span><small>{style.category}</small>{style.name}</span>
              <b aria-hidden="true">{choice === style.id ? "✓" : "↗"}</b>
            </button>
          ))}
        </div>
        {!results.length && <p>No matching styles. Try a different category or clear your search.</p>}
        {limit < results.length && <button className="film-btn more" onClick={() => setLimit(limit + batch)}>Show {Math.min(batch, results.length - limit)} more ↓</button>}
        <footer className="film-credit">
          External references from <a href={galleryUrl}>Lemo-Opuscar</a> by <a href="https://github.com/lemomo-ai/lemo-opuscar">Lemomo (LemoLab)</a>.
          {" "}Gallery stills and cropped tunnel projections under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> with <a href="/video-styles/credits.txt">additional credits</a>.
          {" "}Mascot Screencast illustration by Dodo Agency.
        </footer>
        <dialog className="film-modal" ref={dialog} aria-label="Style preview"
          onKeyDown={e => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}>
          {current && <>
            <div className="film-controls">
              <div aria-live="polite"><small>{current.category}</small>{current.name}</div>
              {results.length > 1 && <>
                <button onClick={() => move(-1)} aria-label="Previous style">←</button>
                <button onClick={() => move(1)} aria-label="Next style">→</button>
              </>}
              <button aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
            </div>
            <Image alt={current.name} src={styleImage(current.id)} width={960} height={540} unoptimized />
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <a href={galleryUrl + "styles/" + current.id + "/"} target="_blank" rel="noopener noreferrer">Watch original demo ↗</a>
              <a href="#packages" className="film-btn" onClick={() => { setChoice(current.id); dialog.current?.close(); }}>Choose this style ↓</a>
            </div>
          </>}
        </dialog>
      </section>
      <section id="packages" className="film-section film-packs">
        <p className="film-label">02 / Video packages</p>
        <h2>Plan your film.</h2>
        <p>Each video comes in one aspect ratio. I’ll confirm the scope, delivery date and final price before work begins.</p>
        <nav className="my-6 flex flex-wrap gap-3" aria-label="Video pricing">
          <a className="film-btn" href="#monthly">Monthly packages ↓</a>
          <a className="film-btn outline-btn" href="#single">Single videos &amp; 3D ↓</a>
        </nav>
        {selected && <div className="film-selected">Your reference · {selected.name} <a href="#styles">Change</a>
          <button onClick={() => setChoice("")}>Remove</button></div>}
        <h2 id="monthly" className="pack-heading">Monthly packages</h2>
        <p>Send your copy, logo and images for a month of short social videos. We’ll reuse approved layouts across the batch. <a className="underline" href="#single">Custom 2D explainers and cinematic 3D are priced separately.</a></p>
        <PackageGrid monthly choice={choice} />
        <h2 id="single" className="pack-heading">Single videos &amp; 3D</h2>
        <PackageGrid monthly={false} choice={choice} />
        <details open>
          <summary>What affects a cinematic 3D quote?</summary>
          <p>Each shot needs its own lighting, camera tests and render time. I’ll send a low-resolution preview for approval. New models, simulations, extra shots, 4K exports and changes that require another final render are priced separately.</p>
        </details>
        <details>
          <summary>Are music, voice-over and sound effects included?</summary>
          <p>Base packages cover visuals. I can sync audio you have permission to use. I’ll quote voice recording, custom sound design and licensed audio separately before sourcing them.</p>
        </details>
        <details>
          <summary>Can I combine styles or request a longer video?</summary>
          <p>Yes. A reference sets the visual direction. Detailed illustration, character work and mixed techniques may need a custom quote. Send your target length, deadline and preferred style.</p>
        </details>
        <Link className="mt-8 inline-block font-bold underline" href={inquiry + (choice ? "&style=" + choice : "") + "#inquiry"}>Request a custom quote ↗</Link>
      </section>
    </>
  );
}
