"use client";

import { useEffect, useRef } from "react";
import styles from "./Atmosphere.module.css";

export function Atmosphere() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = light.current;
    if (!node) return;

    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let x = 0;
    let y = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      node.style.opacity = "0";
    };

    const follow = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest("a, button, figure, [data-workflow]")) {
        if (frame || node.style.opacity === "1") hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        node.style.opacity = "1";
      });
    };

    const detach = () => {
      hide();
      document.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide);
    };

    const sync = () => {
      detach();
      if (!enabled.matches) return;
      document.addEventListener("pointermove", follow, { passive: true });
      document.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      window.addEventListener("scroll", hide, { passive: true });
    };

    sync();
    enabled.addEventListener("change", sync);
    return () => {
      enabled.removeEventListener("change", sync);
      detach();
    };
  }, []);

  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.light} ref={light} />
    </div>
  );
}
