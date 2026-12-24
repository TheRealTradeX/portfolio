import styles from "./CoreResearchFigure.module.css";

const angles = [210, 330, 390, 510];

function point(radius: number, angle: number) {
  const radians = angle * Math.PI / 180;
  // Round before serializing so server and browser paths hydrate identically.
  return [302 + radius * Math.cos(radians), 211 + radius * Math.sin(radians)]
    .map((n) => n.toFixed(2)).join(" ");
}

export function SimulationLifecycle({ active }: { active: number }) {
  return (
    <svg viewBox="0 0 604 420" fill="none" stroke="#6496d1">
      <circle cx="302" cy="211" r="158" strokeOpacity=".5" />
      <circle cx="302" cy="211" r="139" strokeDasharray="1 5" />
      <circle cx="302" cy="211" r="112" strokeOpacity=".45" />
      {Array.from({ length: 120 }, (_, i) => (
        <path key={i} d={`M${point(160, i * 3)}L${point(i % 5 ? 165 : 172, i * 3)}`}
          opacity={i % 5 ? .38 : .9} />
      ))}
      {angles.map((angle, i) => {
        const current = i === active;
        const next = angles[i + 1] ?? angles[0] + 360;
        return (
          <g key={angle}>
            <path d={`M${point(148, angle + 5)} A148 148 0 0 1 ${point(148, next - 5)}`}
              stroke={current ? "#398bff" : "#5783b6"} strokeWidth={current ? 5 : 2} />
            <g transform={`translate(${point(148, angle)})`}>
              <path d={`M0 0l${i === 0 || i === 3 ? -45 : 45} ${i < 2 ? -35 : 35}h${i === 0 || i === 3 ? -87 : 87}`}
                opacity={current ? 1 : .55} />
              <circle r="9" fill="#101c2d" />
              <circle r={current ? 6 : 4} fill={i <= active ? "#a6d1ff" : "#10233b"} />
            </g>
          </g>
        );
      })}
      <path d="M302 211h137" stroke="#80b9ff" strokeWidth="2" className={styles.hand}
        style={{ transform: `rotate(${angles[active]}deg)` }} />
      {angles.map((angle, i) => (
        <g key={angle} transform={`translate(0,${i * 25})`} opacity={i <= active ? 1 : .47}>
          <rect x="230" y="140" width="144" height="20" rx="3"
            fill={i === active ? "#173d70" : "#101c2c"}
            stroke={i === active ? "#6daeff" : "#2b4563"} />
          <circle cx="245" cy="150" r="3" fill={i === active ? "#a4d0ff" : "#334e6d"} />
          <path d={`M258 150h${[66,48,78,60][i]}M346 150h16`} />
        </g>
      ))}
    </svg>
  );
}
