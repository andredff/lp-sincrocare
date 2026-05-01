import { cn } from "../../lib/cn";

const signalPaths = [
  "M112 96 C170 122 214 152 270 204",
  "M488 126 C418 140 374 162 330 206",
  "M104 318 C176 280 226 244 276 218",
  "M480 330 C414 286 372 250 326 218",
  "M236 72 C268 132 278 166 294 196",
  "M352 76 C332 136 322 168 310 196",
];

const nodes = [
  { cx: 112, cy: 96, r: 7, fill: "#D4956A" },
  { cx: 488, cy: 126, r: 7, fill: "#8DA399" },
  { cx: 104, cy: 318, r: 6, fill: "#8DA399" },
  { cx: 480, cy: 330, r: 6, fill: "#D4956A" },
  { cx: 236, cy: 72, r: 5, fill: "#8DA399" },
  { cx: 352, cy: 76, r: 5, fill: "#D4956A" },
];

export function SensoryMapSvg({ className }) {
  return (
    <svg
      className={cn("sincro-sensory-map block h-full w-full", className)}
      role="img"
      aria-label="Mapa sensorial minimalista com sinais desconectados"
      viewBox="0 0 600 420"
      focusable="false"
    >
      <defs>
        <radialGradient id="sensoryCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EAE0D5" stopOpacity="0.9" />
          <stop offset="58%" stopColor="#8DA399" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F2F0ED" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="210" r="138" fill="url(#sensoryCoreGlow)" />
      <circle cx="300" cy="210" r="46" fill="#FFFFFF" stroke="#C8D6CE" strokeWidth="2" />
      <path
        d="M300 164 C258 166 230 196 232 232 C234 268 266 286 300 286 C334 286 366 268 368 232 C370 196 342 166 300 164Z"
        fill="none"
        stroke="#8DA399"
        strokeOpacity="0.58"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M300 164V286" stroke="#8DA399" strokeOpacity="0.32" strokeDasharray="3 8" strokeWidth="1.6" />
      {signalPaths.map((d, index) => (
        <path
          key={d}
          className="sincro-sensory-signal"
          d={d}
          fill="none"
          stroke={index % 2 ? "#8DA399" : "#D4956A"}
          strokeWidth="2"
          strokeDasharray="9 12"
          strokeLinecap="round"
          strokeOpacity="0.48"
          style={{ animationDelay: index * 0.28 + "s" }}
        />
      ))}
      {nodes.map((node, index) => (
        <circle
          key={String(node.cx) + "-" + String(node.cy)}
          className="sincro-sensory-node"
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill={node.fill}
          opacity="0.78"
          style={{ animationDelay: index * 0.22 + "s" }}
        />
      ))}
      <circle className="sincro-sensory-core" cx="300" cy="210" r="9" fill="#2B2B2B" opacity="0.82" />
    </svg>
  );
}
