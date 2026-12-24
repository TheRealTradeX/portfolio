import { useId } from "react";

const layers = [0, 1, 2];

export function ResearchStudy({ active }: { active: number }) {
  const pane = useId();
  return (
    <svg viewBox="0 0 604 420" fill="none" stroke="#78b6ff">
      <defs>
        <linearGradient id={pane} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#204b82" stopOpacity=".65" />
          <stop offset=".66" stopColor="#101b2b" stopOpacity=".84" />
          <stop offset="1" stopColor="#173354" stopOpacity=".92" />
        </linearGradient>
      </defs>
      <g strokeDasharray="3 5" opacity=".6">
        <path d="M79 175v94 M525 153v94 M279 270v94 M259 89v94 M459 184v94" />
      </g>
      {layers.map((i) => (
        <g key={i} transform={`translate(0,${94 - i * 47})`}>
          <path d="M79 175L325 58 525 153 279 270Z" fill={`url(#${pane})`}
            strokeOpacity={active === i ? 1 : .55} />
          <g transform="matrix(1 -.4756 1 .4756 79 175)">
            {Array.from({ length: 20 }, (_, j) => (
              <path key={j} d={`M${12 * j + 9} 4v192`} opacity={active === i ? .65 : .22} />
            ))}
            {Array.from({ length: 9 }, (_, j) => (
              <path key={j} d={`M6 ${20 * j + 20}h234`} opacity={active === i ? .58 : .22} />
            ))}
            {i === 2 && (
              <g opacity={active === 2 ? 1 : .35}>
                <path d="M180 0h66v200h-66Z" fill="#398bff" fillOpacity=".42" />
                {Array.from({ length: 14 }, (_, j) => (
                  <path key={j} d={`M${j * 4 + 184} 4V196`} opacity=".6" />
                ))}
              </g>
            )}
            {i === 0 && <path d="M0 100h245" stroke="#398bff" strokeWidth="3" />}
            <path d="M180 0v200" stroke={active === 1 ? "#fff" : "#80b9ff"}
              strokeWidth={active === 1 ? 3 : 1.5} />
          </g>
          <path d="M79 175L279 270 525 153" stroke={active === i ? "#b6d8ff" : "#398bff"}
            strokeWidth={active === i ? 2.5 : 1} />
        </g>
      ))}
      {active === 1 && <path d="M259 89L459 184v94L259 183Z" fill="#398bff" fillOpacity=".44" />}
      {active === 0 && <path d="M79 269L325 152 525 247 279 364Z" strokeDasharray="3 3" fill="#398bff" fillOpacity=".18" />}
      {[[222,337,45,391], [259,89,45,60], [459,184,559,96]].map(([x,y,end,base],i) => (
        <g key={i} opacity={active === i ? 1 : .56}>
          <path d={`M${x} ${y}L${i === 0 ? 210 : (x + end) / 2} ${base}H${end}`} />
          <circle cx={x} cy={y} r={active === i ? 5 : 3} fill="#e3f1ff" />
          {active === i && <circle cx={x} cy={y} r="11" />}
        </g>
      ))}
    </svg>
  );
}
