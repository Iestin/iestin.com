// Illustrated wallpaper: layered hills, pines, a low sun and a few birds.
const pines: Array<[number, number, number]> = [
  [60, 372, 1.25], [118, 384, 0.9], [170, 392, 1.1], [1010, 398, 0.85], [1075, 384, 1.2],
  [1140, 372, 1], [1200, 360, 1.35], [1268, 352, 0.95], [1330, 342, 1.2], [1396, 336, 1],
];

export function Wallpaper() {
  return (
    <svg
      className="wallpaper"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle cx="1130" cy="150" r="54" fill="#f2c94c" opacity="0.85" />
      <circle cx="1130" cy="150" r="78" fill="#f2c94c" opacity="0.18" />
      <g fill="none" stroke="#2b2118" strokeWidth="2.5" strokeLinecap="round" opacity="0.6">
        <path d="M820 120q9-10 18 0q9-10 18 0" />
        <path d="M884 92q7-8 14 0q7-8 14 0" />
        <path d="M760 160q6-7 12 0q6-7 12 0" />
      </g>
      <path
        d="M0 300C140 240 260 250 400 290S640 330 780 270s300-90 430-30 170 60 230 40V520H0z"
        fill="#cfd6b8"
      />
      <path
        d="M0 360c120-50 250-60 380-20s250 70 400 30 260-90 380-70 200 50 280 30V520H0z"
        fill="#a9b98c"
      />
      <path
        d="M0 430c160-60 300-50 460-10s300 40 470 0 320-90 510-110V520H0z"
        fill="#6f8f72"
      />
      <g>
        {pines.map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-3" y="28" width="6" height="16" fill="#5a4632" />
            <path d="M0-34l16 26h-9l14 22h-10l13 20H-24l13-20h-10l14-22h-9z" fill="#2c4a3c" />
          </g>
        ))}
      </g>
      <path d="M0 478c220-44 420-34 700-6s480 10 740-36V520H0z" fill="#2c4a3c" />
    </svg>
  );
}
