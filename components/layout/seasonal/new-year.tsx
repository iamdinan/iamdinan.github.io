import { round, type SeasonDesign } from "./design";

const ball = { x: 60, y: 86, radius: 34 };

// Rows of tiles: straight lines across the ball, each as wide as the ball is there.
const rows = [-22, -11, 0, 11, 22].map((offset) => ({
  y: ball.y + offset,
  half: round(Math.sqrt(ball.radius ** 2 - offset ** 2)),
}));

/** Drifting confetti in the site's colours and a gold mirror ball. */
export const newYear: SeasonDesign = {
  items: {
    motion: "fall",
    shape: <rect x="6" y="2" width="12" height="20" rx="2" fill="currentColor" />,
    colors: ["#f5c04a", "var(--color-orange)", "white"],
    count: 45,
    size: [6, 12],
    opacity: [0.3, 0.7],
    tilt: 80,
  },
  corner: (
    <>
      {/* Cord and cap it hangs from */}
      <path d="M60 0 V50" stroke="#b6b4bd" strokeWidth="2" />
      <rect x="54" y="46" width="12" height="8" rx="2" fill="#a87a24" />
      <circle cx={ball.x} cy={ball.y} r={ball.radius} fill="#d9a53a" />
      {/* Light from the top left */}
      <ellipse cx="50" cy="74" rx="19" ry="17" fill="#f0c765" />
      <ellipse cx="46" cy="69" rx="9" ry="8" fill="#fbe3a1" />
      {/* Tile edges */}
      <g fill="none" stroke="#96691c" strokeWidth="1.2">
        <circle cx={ball.x} cy={ball.y} r={ball.radius} />
        <ellipse cx={ball.x} cy={ball.y} rx="23" ry={ball.radius} />
        <ellipse cx={ball.x} cy={ball.y} rx="10" ry={ball.radius} />
        {rows.map(({ y, half }) => (
          <path key={y} d={`M${ball.x - half} ${y} H${ball.x + half}`} />
        ))}
      </g>
      {/* Glints */}
      <g fill="white">
        <path d="M42 56 L44.5 64.5 L53 67 L44.5 69.5 L42 78 L39.5 69.5 L31 67 L39.5 64.5 Z" />
        <path d="M82 92 L83.5 97.5 L89 99 L83.5 100.5 L82 106 L80.5 100.5 L75 99 L80.5 97.5 Z" />
      </g>
    </>
  ),
};
