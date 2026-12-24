"use client";

import { useEffect, useRef } from "react";
import styles from "./Atmosphere.module.css";

// Each drawing runs from the page edge toward the reading column.
// The two sets of paths share junctions but move at slightly different depths.
const fields = [
  {
    points: [[-9,72],[44,117],[76,37],[133,79],[101,161],[185,142],[211,49],[262,104],[318,64],[240,199],[363,158],[292,281],[154,269],[108,231],[39,307],[14,208],[76,378],[204,399]],
    near: "M-9 72L44 117 133 79 101 161 185 142 240 199 318 64M185 142L262 104 211 49M240 199L154 269 108 231 39 307 76 378M101 161L14 208",
    far: "M-9 72L76 37 44 117 14 208 108 231 101 161 44 117M76 37L133 79 211 49 185 142M262 104L363 158 240 199 292 281 154 269 204 399M14 208L39 307 154 269",
    accent: "M44 117L101 161 185 142M39 307L108 231",
    stars: [1,5,13],
  },
  {
    points: [[-4,25],[38,86],[125,122],[185,89],[227,177],[130,208],[82,154],[26,201],[65,283],[165,342],[206,247],[279,232],[346,309],[291,372],[370,166],[8,384]],
    near: "M-4 25L38 86 125 122 185 89 227 177 130 208 82 154 26 201 65 283 165 342 206 247 279 232 346 309M38 86L82 154 125 122 130 208 65 283",
    far: "M38 86L26 201 130 208 206 247 227 177 279 232 370 166M165 342L291 372 279 232M65 283L8 384M185 89L370 166",
    accent: "M26 201L82 154 130 208M227 177L206 247",
    stars: [6,8,4],
  },
  {
    points: [[12,119],[93,54],[76,150],[148,189],[242,87],[359,94],[287,141],[228,223],[262,291],[199,357],[140,284],[69,315],[98,406],[-5,240],[353,257]],
    near: "M12 119L76 150 93 54 148 189 242 87 287 141 228 223 148 189 140 284 69 315 98 406M76 150L-5 240 140 284 228 223 262 291",
    far: "M12 119L93 54 242 87 359 94 287 141 353 257 262 291 199 357 140 284M69 315L-5 240M76 150L148 189",
    accent: "M76 150L148 189 228 223M69 315L140 284",
    stars: [2,3,10],
  },
  {
    points: [[-8,348],[76,273],[21,218],[89,139],[128,17],[174,109],[242,74],[297,188],[368,201],[226,279],[175,206],[183,341],[310,393],[50,48]],
    near: "M-8 348L76 273 21 218 89 139 174 109 242 74 297 188 226 279 175 206 89 139M76 273L175 206 174 109M226 279L183 341",
    far: "M21 218L175 206 297 188 368 201M76 273L183 341 310 393 226 279M89 139L50 48 128 17 174 109M89 139L128 17",
    accent: "M89 139L175 206 76 273M242 74L174 109",
    stars: [3,10,1],
  },
];

export function Atmosphere() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!field.current) return;
    const drawings = field.current.querySelectorAll("svg");
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    let frame = 0;
    let x = 0;
    let y = 0;
    let active: SVGSVGElement | undefined;

    function reset() {
      if (!active) return;
      active.style.removeProperty("--dx");
      active.style.removeProperty("--dy");
      active.removeAttribute("data-near");
      active = undefined;
    }

    function rest() {
      cancelAnimationFrame(frame);
      frame = 0;
      reset();
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        for (const drawing of drawings) {
          const box = drawing.getBoundingClientRect();
          if (!box.width || x < box.left || x > box.right || y < box.top || y > box.bottom) continue;
          if (active !== drawing) {
            reset();
            active = drawing;
            active.setAttribute("data-near", "");
          }
          const direction = drawing.hasAttribute("data-right") ? -1 : 1;
          active.style.setProperty("--dx", direction * ((x - box.left) / box.width - .5) * 14 + "px");
          active.style.setProperty("--dy", ((y - box.top) / box.height - .5) * 12 + "px");
          return;
        }
        reset();
      });
    }

    function sync() {
      rest();
      document.removeEventListener("pointermove", follow);
      if (enabled.matches && !document.hidden) {
        document.addEventListener("pointermove", follow, { passive: true });
      }
    }

    sync();
    enabled.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("pointerleave", rest);
    window.addEventListener("blur", rest);
    window.addEventListener("scroll", rest, { passive: true });
    return () => {
      rest();
      enabled.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerleave", rest);
      window.removeEventListener("blur", rest);
      window.removeEventListener("scroll", rest);
    };
  }, []);

  return (
    <div className={styles.field} ref={field} aria-hidden="true">
      {fields.map(({ points, near, far, accent, stars }, i) => (
        <svg key={i} viewBox="0 0 400 420" data-right={i % 2 === 0 ? "" : undefined} fill="none">
          <g className={styles.far}>
            <path d={far} />
          </g>
          <g className={styles.near}>
            <path d={near} />
            <path className={styles.accent} d={accent} />
            {points.map(([cx, cy], index) => (
              <circle key={index} cx={cx} cy={cy} r={stars.includes(index) ? 2.5 : 1.6}
                className={stars.includes(index) ? styles.star : undefined} />
            ))}
          </g>
        </svg>
      ))}
    </div>
  );
}
