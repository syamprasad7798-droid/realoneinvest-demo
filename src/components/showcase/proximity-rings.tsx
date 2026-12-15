/** Concentric "distance rings" around the site, with places at their listed distances (miles). */
export function ProximityRings({ center, places }: { center: string; places: { name: string; miles: number }[] }) {
  const max = 0.6;
  const R = 170;
  const angles = [-60, 25, 150, 230, 300, 95];
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-md">
      <svg
        viewBox="-200 -200 400 400"
        className="h-full w-full"
        role="img"
        aria-label={`${center} and nearby places: ${places.map((p) => `${p.name} ${p.miles} mi`).join(", ")}`}
      >
        <defs>
          <radialGradient id="rsq-glow">
            <stop offset="0%" stopColor="#fb8500" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fb8500" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r={R} fill="url(#rsq-glow)" />
        {[0.1, 0.2, 0.3, 0.4, 0.5].map((m) => (
          <g key={m}>
            <circle r={(m / max) * R} fill="none" stroke="#ffffff" strokeOpacity={0.18} strokeDasharray="2 5" />
            {(m === 0.3 || m === 0.5) && (
              <text x={0} y={(m / max) * R + 12} textAnchor="middle" fontSize="9" fill="#ffffff" fillOpacity={0.6}>
                {m} mi
              </text>
            )}
          </g>
        ))}
        <circle r="9" fill="#fb8500" />
        <circle r="16" fill="none" stroke="#fb8500" strokeOpacity={0.6} />
        {places.map((p, i) => {
          const a = (angles[i % angles.length] * Math.PI) / 180;
          const r = (p.miles / max) * R;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          const right = x >= 0;
          return (
            <g key={p.name}>
              <line x1={0} y1={0} x2={x} y2={y} stroke="#ffb15e" strokeOpacity={0.35} />
              <circle cx={x} cy={y} r="5" fill="#ffffff" />
              <text x={x + (right ? 9 : -9)} y={y + 4} textAnchor={right ? "start" : "end"} fontSize="12" fontWeight="600" fill="#ffffff">
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
