const shapes = {
  home: <path d="M60 110 120 62l60 48M76 100v62h88v-62M108 162v-34h24v34" />,
  pin: <><path d="M120 178s-48-46-48-82a48 48 0 0 1 96 0c0 36-48 82-48 82Z" /><circle cx="120" cy="96" r="16" /></>,
  tower: <path d="M92 178 120 80l28 98M102 144h36M120 80v-8M96 96a30 30 0 0 1 0-42m48 0a30 30 0 0 1 0 42M80 112a52 52 0 0 1 0-74m80 0a52 52 0 0 1 0 74" />,
};

export default function Art({ name }) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className="w-full max-w-72 text-white">
      <g fill="none" stroke="currentColor">
        <circle cx="120" cy="120" r="112" strokeWidth="8" strokeDasharray="1.5 10.2" className="spin opacity-40" />
        <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</g>
      </g>
    </svg>
  );
}
