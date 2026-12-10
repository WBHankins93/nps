'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export const GALLERY_PHOTOS = [
  { src: "/nps-images/IMG_1_0108.jpg", alt: "Curved pool with brick coping and an automatic cleaner" },
  { src: "/nps-newest-images/IMG_2_6192.jpg", alt: "Pool steps with a blue and white mosaic tile medallion" },
  { src: "/nps-images/IMG_1_2911.jpg", alt: "Long pool with a robotic cleaner along a planted fence" },
  { src: "/nps-newest-images/IMG_3_6843.jpg", alt: "Freeform pool with a wide sun shelf and a raised stone spa" },
  { src: "/nps-newest-images/IMG_2_5650.jpg", alt: "Narrow courtyard plunge pool with a wall fountain" },
  { src: "/nps-newest-images/IMG_3_6674.jpg", alt: "Freeform pool with a beach entry beside a modern house" },
  { src: "/nps-images/IMG_1_2109.jpg", alt: "Freeform pool with a raised spa and a stone deck" },
  { src: "/nps-newest-images/IMG_2_6023.jpg", alt: "L-shaped pool with a broad concrete deck" },
];

export default function GalleryPreview() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = GALLERY_PHOTOS.length;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : GALLERY_PHOTOS[index];

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Our work</p>
          <h2 id="work-title">Pools we look after</h2>
          <p className="lede">Real photos from homes on our routes across Greater New Orleans. No stock photos.</p>
        </div>
        <div className="gallery">
          {GALLERY_PHOTOS.map((p, i) => (
            <button key={p.src} type="button" onClick={() => open(i)} aria-label={`View larger: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 860px) 50vw, 25vw" quality={70} />
            </button>
          ))}
        </div>
        <div className="gallery-foot">
          <p>Tap any photo to see it larger.</p>
          <Link className="text-link" href="/gallery">See the full gallery</Link>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        {current && (
          <>
            <Image src={current.src} alt={current.alt} width={900} height={1200} sizes="(max-width: 900px) 92vw, 900px" quality={75} />
            <div className="lb-bar">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">Previous</button>
              <span aria-live="polite">{(index ?? 0) + 1} of {count}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">Next</button>
              <button type="button" onClick={close}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
