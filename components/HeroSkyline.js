// Drawn skyline so the hero needs no stock photo. Swap for a real photo
// (public/hero.webp) whenever one is ready.
export default function HeroSkyline() {
  const bars = [
    [0, 140], [40, 90], [70, 170], [110, 120], [150, 200], [195, 110], [230, 160], [270, 95],
    [300, 230], [345, 130], [380, 180], [420, 100], [455, 150], [500, 210], [540, 120],
    [575, 170], [615, 90], [650, 190], [695, 130], [730, 160], [770, 105], [805, 220],
    [850, 140], [890, 175], [930, 115], [965, 160], [1005, 200], [1050, 125], [1090, 150],
    [1130, 185], [1170, 110], [1205, 165], [1245, 135], [1285, 200], [1325, 120], [1365, 150],
  ];
  return (
    <svg viewBox="0 0 1400 400" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-3/4 w-full" aria-hidden>
      <g fill="rgba(255,255,255,0.07)">
        {bars.map(([x, h]) => <rect key={x} x={x} y={400 - h} width="34" height={h} />)}
        {/* tower */}
        <rect x="726" y="40" width="8" height="360" />
        <ellipse cx="730" cy="170" rx="22" ry="10" />
        <rect x="716" y="180" width="28" height="220" />
      </g>
    </svg>
  );
}
