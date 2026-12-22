import styles from "./CoreResearchFigure.module.css";

const paths = [
  {
    id: "history",
    name: "Historical study",
    stages: ["Historical data", "Versioned study", "Study report"],
  },
  {
    id: "replay",
    name: "Synthetic replay",
    stages: ["Synthetic inputs", "Saved configuration", "Simulated orders"],
  },
] as const;

// Perspective drawing of a record stack. Each layer is a sheet in the
// schematic, with no correspondence to prices or the number of records.
function Records({ replay }: { replay: boolean }) {
  return (
    <g transform="translate(84 90)">
      {Array.from({ length: 5 }, (_, index) => (
        <g key={index} transform={`translate(0 ${29 - index * 14})`}>
          <path d="M-58 0 0 28 58 0 58 5 0 33 -58 5Z" fill="#11131d" stroke="currentColor" strokeOpacity=".55" />
          <path d="M-58 0 0 -28 58 0 0 28Z" fill="#1b1d2c" stroke="currentColor" />
        </g>
      ))}
      <g transform="matrix(1 .48 -1 .48 0 -54)" fill="currentColor">
        {Array.from({ length: 7 }, (_, i) => (
          replay ? (
            <path key={i} d={`M7 ${8 + i * 6}h39`} stroke="currentColor" strokeWidth="2" strokeDasharray="2 4" />
          ) : (
            <rect key={i} x="8" y={8 + i * 6} width="38" height="1.6" />
          )
        ))}
      </g>
    </g>
  );
}

function Output({ replay }: { replay: boolean }) {
  return (
    <g transform="translate(612 90)">
      {[18, 9, 0].map((offset) => (
        <path key={offset} transform={`translate(${offset} ${-offset / 2})`}
          d="M-43 -35 25 -55V37L-43 57Z" fill="#1a1d2b" stroke="currentColor" />
      ))}
      <g transform="matrix(1 -.295 0 1 -33 -26)" stroke="currentColor">
        <path d="M0 0h18M0 7h39" strokeWidth="2" />
        {replay ? (
          <g fill="currentColor">
            <path d="M6 21v42" strokeDasharray="2 3" />
            {[22, 41, 60].map((y) => (
              <g key={y}>
                <circle cx="6" cy={y} r="3" />
                <path d={`M16 ${y}h27`} />
              </g>
            ))}
          </g>
        ) : (
          <>
            <path d="M0 20h48v28H0z M0 30h48 M0 39h48 M13 20v28 M31 20v28" strokeOpacity=".72" />
            <path d="M0 59h42 M0 65h32" />
          </>
        )}
      </g>
    </g>
  );
}

function Trace({ replay }: { replay: boolean }) {
  const tone = replay ? "replay" : "history";
  return (
    <svg aria-hidden="true" viewBox="0 0 700 180" fill="none">
      <defs>
        <linearGradient id={tone + "-wire"}>
          <stop stopColor="currentColor" stopOpacity=".25" />
          <stop offset=".5" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <path d="M0 90H700 M350 0V180" stroke="currentColor" strokeOpacity=".3" strokeDasharray="2 5" />
      <g stroke={`url(#${tone}-wire)`} strokeWidth=".95">
        {Array.from({ length: 39 }, (_, index) => {
          const t = index / 38;
          const start = 75 + t * 34;
          const end = 68 + t * 42;
          const control = 90 + Math.sin(t * Math.PI * 2) * 67;
          const mid = 90 + (t - 0.5) * 114;
          const bend = replay ? 180 - control : control;
          return (
            <path key={index} opacity={index % 4 ? 0.5 : 1}
              d={`M96 ${start} C205 ${start} 216 ${bend} 350 ${mid} S490 ${end} 579 ${end}`} />
          );
        })}
      </g>
      <g stroke="currentColor">
        {[-32, -16, 0, 16, 32].map((offset) => (
          <g key={offset} transform={`translate(${350 + offset} 90)`}>
            <ellipse rx="27" ry="69" transform="rotate(17)" fill="currentColor"
              fillOpacity=".035" strokeOpacity={offset === 0 ? 1 : .47}
              strokeDasharray={replay && offset ? "3 4" : undefined} />
            <circle cx="20" cy="-66" r="2" fill="currentColor" />
          </g>
        ))}
        <path d="M287 32v-12h12 M401 20h12v12 M287 148v12h12 M401 160h12v-12" strokeOpacity=".55" />
      </g>
      <Records replay={replay} />
      <Output replay={replay} />
    </svg>
  );
}

export function CoreResearchFigure() {
  return (
    <figure className={styles.figure}>
      <figcaption>How CORE evaluates an idea</figcaption>
      <fieldset className={styles.controls}>
        <legend className="sr-only">Emphasize a workflow</legend>
        {[{ id: "both", name: "Both paths" }, ...paths].map(({ name, id }) => (
          <label key={id}>
            <input type="radio" name="workflow" value={id} defaultChecked={id === "both"} />
            {name}
          </label>
        ))}
      </fieldset>
      {paths.map(({ id, name, stages }) => (
        <div key={id} className={styles.lane} data-path={id}>
          <Trace replay={id === "replay"} />
          <ol aria-label={name}>
            {stages.map((stage) => <li key={stage}>{stage}</li>)}
          </ol>
        </div>
      ))}
    </figure>
  );
}
