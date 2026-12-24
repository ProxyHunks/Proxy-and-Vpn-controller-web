const NODES = [['Your phone', 60], ['Proxy server', 300], ['Website', 540]];

/** Animated picture of the route a request takes. */
export default function Flow() {
  return (
    <figure className="reveal my-10">
      <svg viewBox="0 0 600 130" role="img" aria-label="Traffic goes from your phone to the proxy server, then to the website" className="w-full text-white">
        <path d="M100 55H260M340 55H500" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 9" className="march" />
        {NODES.map(([label, x]) => (
          <g key={label}>
            <circle cx={x} cy="55" r="36" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx={x} cy="55" r="8" fill="currentColor" />
            <text x={x} y="120" textAnchor="middle" fontSize="18" fill="currentColor">{label}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
