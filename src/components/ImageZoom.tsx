"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Opens a[data-zoom] links in a full-window dialog. The links work on their
 * own, so this only improves on them when JavaScript is available.
 */
export function ImageZoom() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const [shown, setShown] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>(
        "a[data-zoom]",
      );
      if (!link) return;
      event.preventDefault();
      trigger.current = link;
      setShown({
        src: link.getAttribute("href") ?? "",
        alt: link.querySelector("img")?.alt ?? "",
      });
      dialog.current?.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Full-size screenshot"
      className="zoom-dialog"
      onClose={() => {
        // The browser normally restores focus before this queued event fires.
        if (document.activeElement === document.body) {
          trigger.current?.focus({ preventScroll: true });
        }
      }}
      onClick={() => dialog.current?.close()}
    >
      <button
        type="button"
        className="absolute top-3 right-4 rounded bg-surface px-4 py-3 text-[15px] text-ink-secondary hover:text-ink"
      >
        Close
      </button>
      {shown && (
        // The source file at its natural size; next/image would resample it.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shown.src} alt={shown.alt} />
      )}
    </dialog>
  );
}
