const shapes = {
  phone: <path d="M84 56h72v128H84zM108 70h24M112 170h16" />,
  globe: <path d="M120 62a58 58 0 1 0 0 116 58 58 0 0 0 0-116ZM62 120h116M120 62c-32 30-32 86 0 116 32-30 32-86 0-116" />,
  shield: <path d="M120 58 68 78v38c0 34 24 56 52 68 28-12 52-34 52-68V78ZM96 118l18 18 32-34" />,
  code: <path d="m96 86-36 34 36 34M144 86l36 34-36 34M134 70l-28 100" />,
  people: <path d="M96 108a20 20 0 1 0 0-40 20 20 0 0 0 0 40ZM58 170c0-52 76-52 76 0M152 112a16 16 0 1 0 0-32M148 134c24 0 36 14 36 36" />,
  home: <path d="M60 110 120 62l60 48M76 100v62h88v-62M108 162v-34h24v34" />,
  pin: <><path d="M120 178s-48-46-48-82a48 48 0 0 1 96 0c0 36-48 82-48 82Z" /><circle cx="120" cy="96" r="16" /></>,
  tower: <path d="M92 178 120 80l28 98M102 144h36M120 80v-8M96 96a30 30 0 0 1 0-42m48 0a30 30 0 0 1 0 42M80 112a52 52 0 0 1 0-74m80 0a52 52 0 0 1 0 74" />,
};

export default function Art({ name }) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden="true" className="art reveal w-full max-w-72 text-white">
      <g fill="none" stroke="currentColor">
        <circle cx="120" cy="120" r="112" strokeWidth="8" strokeDasharray="1.5 10.2" className="spin opacity-40" />
        <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</g>
      </g>
    </svg>
  );
}
