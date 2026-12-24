"use client";

import { useId, useRef, useState, type PointerEvent } from "react";
import { ResearchStudy } from "./ResearchStudy";
import { SimulationLifecycle } from "./SimulationLifecycle";
import styles from "./CoreResearchFigure.module.css";

const modes = ["Research", "Simulation"] as const;

const research = [
  ["Saved inputs", "A study preserves its dataset and configuration version.", "left", 86],
  ["Time split", "The split keeps observations in chronological order.", "left", 9],
  ["Holdout", "A later period is reserved for evaluation.", "right", 17],
] as const;

const simulation = [
  ["Input", "Replay reads the next observation from retained synthetic inputs.", "left", 18],
  ["Order", "The simulator models an order without sending it to a broker.", "right", 18],
  ["Fill", "The simulator records the fill against the modeled order.", "right", 82],
  ["Ledger", "Simulated entries stay separate from the financial ledger.", "left", 82],
] as const;

export function CoreResearchFigure() {
  const id = useId();
  const [mode, setMode] = useState<typeof modes[number]>("Research");
  const [layer, selectLayer] = useState(2);
  const [step, selectStep] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const study = mode === "Research";
  const choices = study ? research : simulation;
  const selected = study ? layer : step;

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (!study || event.pointerType !== "mouse" ||
        !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const yaw = (event.clientX - box.left) / box.width - .5;
    const pitch = .5 - (event.clientY - box.top) / box.height;
    scene.current?.style.setProperty("--pose", `rotateX(${pitch * 9}deg) rotateY(${yaw * 10}deg)`);
  }

  return (
    <figure className={styles.figure} data-workflow={mode}>
      <div className={styles.bar}>
        <span className={styles.name}>CORE</span>
        <fieldset>
          <legend className="sr-only">Explore a CORE workflow</legend>
          {modes.map((name) => (
            <label key={name}>
              <input type="radio" name={id} checked={mode === name}
                onChange={() => setMode(name)} />
              {name}
            </label>
          ))}
        </fieldset>
      </div>
      <div className={styles.stage} onPointerMove={tilt}
        onPointerLeave={() => scene.current?.style.removeProperty("--pose")}>
        <div className={styles.scene} ref={scene} key={mode} aria-hidden="true">
          {study ? <ResearchStudy active={layer} /> : <SimulationLifecycle active={step} />}
        </div>
        <div role="group" aria-label={study ? "Inspect a study layer" : "Inspect a replay event"}>
          {choices.map(([name, , side, top], index) => (
            <button key={name} type="button" className={styles.marker}
              style={{ [side]: "5%", top: top + "%" }}
              aria-pressed={selected === index}
              onClick={() => study ? selectLayer(index) : selectStep(index)}>
              {name}
            </button>
          ))}
        </div>
        {!study && (
          <button type="button" className={styles.advance}
            onClick={() => selectStep((step + 1) % simulation.length)}
            aria-label={step === 3 ? "Restart synthetic replay" : "Next synthetic replay event"}>
            {step === 3 ? "Restart" : "Next"} <span aria-hidden="true">{step === 3 ? "↺" : "→"}</span>
          </button>
        )}
      </div>
      <figcaption>
        <span>{study ? "Historical data · Versioned study" : "Synthetic replay · Simulated orders"}</span>
        <p aria-live="polite" aria-atomic="true">{choices[selected][1]}</p>
      </figcaption>
      <noscript>Research uses historical data for versioned studies. Simulation uses synthetic inputs for modeled orders only.</noscript>
    </figure>
  );
}
