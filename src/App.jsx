import { useEffect, useState } from 'react';
import Art from './Art';
import { MENU, PAGES } from './data';

const EMAIL = 'support@proxyhunks.xyz';
const APK_DOWNLOAD = '/downloads/proxy-vpn-controller.apk';

const steps = [
  ['Add a server', 'Paste your proxy details or type them in.'],
  ['Tap connect', 'Accept the Android connection request once.'],
  ['Check your IP', 'The home screen shows the address you are using.'],
];

const faqs = [
  ['Which proxies work?', 'SOCKS5 and HTTP, with or without a login. HTTP proxies carry TCP traffic only.'],
  ['Which phones are supported?', 'Android 10 or newer.'],
  ['Can I use my own server?', 'Yes. Add it by hand and save it as a profile.'],
  ['Are premium servers available?', 'Not yet. They are planned for people without a proxy of their own.'],
];

const CTA = 'inline-block rounded-full px-7 py-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4';

function Phone({ src, alt, className = '' }) {
  return <img src={src} alt={alt} className={`w-full rounded-[2.5rem] border-[6px] border-neutral-800 shadow-2xl shadow-white/10 ${className}`} />;
}

function Dial() {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 w-[56rem] max-w-none -translate-x-1/2 text-white/15">
      {Array.from({ length: 90 }, (_, i) => (
        <line key={i} y1="-98" y2="-90" stroke="currentColor" strokeWidth="0.4" transform={`rotate(${i * 4})`} />
      ))}
    </svg>
  );
}

function Nav({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  const links = Object.entries(MENU).map(([group, keys]) => (
    <div key={group} className="group relative py-2">
      {keys.length === 1 ? (
        <a href={`#/${keys[0]}`} onClick={() => setOpen(false)} className="hover:text-white">{group}</a>
      ) : (
        <>
          <span tabIndex="0">{group}</span>
          <div className="flex flex-col pl-4 md:invisible md:absolute md:left-0 md:top-full md:w-56 md:rounded-2xl md:border md:border-white/10 md:bg-neutral-950 md:p-4 md:group-hover:visible md:group-focus-within:visible">
            {keys.map(k => <a key={k} href={`#/${k}`} onClick={() => setOpen(false)} className="py-2 hover:text-white">{PAGES[k].title}</a>)}
          </div>
        </>
      )}
    </div>
  ));
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#/" className="font-semibold">Proxy and VPN</a>
        <div className="hidden gap-8 text-sm text-neutral-400 md:flex">{links}</div>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="space-y-1.5 p-2 md:hidden">
          <span className={`block h-0.5 w-6 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>
      {open && <div className="max-h-[75vh] overflow-y-auto border-t border-white/10 px-6 py-4 text-neutral-400 md:hidden">{links}</div>}
    </header>
  );
}

function Page({ page }) {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{page.title}</h1>
          <p className="mt-5 text-lg text-neutral-400">{page.lead}</p>
        </div>
        <Art name={page.art} />
      </div>
      {page.items.map(x => (
        <article key={x.h} className="reveal grid gap-2 border-t border-white/10 py-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-xl font-semibold">{x.h}</h2>
          <p className="text-neutral-400">{x.t}</p>
        </article>
      ))}
    </main>
  );
}

const TOUR = [
  ['home', 'One tap to connect', 'The dial lights up and shows your exit IP.'],
  ['profiles', 'Keep your servers together', 'Search, favourite and check latency.'],
  ['api', 'Import with a key', 'Bring in every proxy on your account at once.'],
];

export default function App() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const change = () => {
      setRoute(window.location.hash);
      if (window.location.hash.startsWith('#/')) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [route]);
  const page = PAGES[route.slice(2)];
  return (
    <div className="overflow-x-hidden font-light">
      <Nav route={route} />

      {page ? <Page key={route} page={page} /> : (
      <main>
        <section className="relative isolate px-6 pt-24 text-center">
          <Dial />
          <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Your whole phone, through your proxy.
          </h1>
          <p className="mx-auto mb-9 mt-6 max-w-md text-lg text-neutral-400">
            One tap connects your Android phone through a SOCKS5 or HTTP server.
          </p>
          <a href={APK_DOWNLOAD} download="Proxy and vpn controller.apk" className={`${CTA} bg-white text-black hover:bg-neutral-300`}>Download early access APK</a>
          <div className="mx-auto mt-20 flex max-w-4xl items-start justify-center gap-8">
            <Phone src="/profiles.jpg" alt="Saved proxy profiles" className="mt-16 hidden max-w-56 brightness-60 md:block" />
            <Phone src="/home.jpg" alt="Home screen while connected" className="max-w-72" />
            <Phone src="/api.jpg" alt="Import profiles with an API key" className="mt-16 hidden max-w-56 brightness-60 md:block" />
          </div>
          <p className="mt-4 text-xs text-neutral-500">App preview with sample data</p>
        </section>

        <section className="mx-auto mt-28 max-w-5xl px-6">
          {TOUR.map(([img, h, t], i) => (
            <div key={img} className="reveal grid items-center gap-8 py-12 md:grid-cols-2">
              <Phone src={`/${img}.jpg`} alt={h} className={`mx-auto max-w-64 ${i % 2 ? 'md:order-2' : ''}`} />
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">{h}</h2>
                <p className="mt-3 text-neutral-400">{t}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="mx-auto mt-16 grid max-w-5xl gap-12 px-6 md:grid-cols-3">
          {MENU.Proxy.map(k => (
            <a key={k} href={`#/${k}`} className="reveal flex flex-col items-center text-center">
              <Art name={PAGES[k].art} />
              <h3 className="mt-6 text-xl font-semibold">{PAGES[k].title}</h3>
              <p className="mt-2 text-neutral-400">{PAGES[k].lead}</p>
              <span className="mt-2 text-sm text-neutral-500">Coming soon</span>
            </a>
          ))}
        </section>

        <section id="how" className="mx-auto mt-28 max-w-6xl scroll-mt-20 px-6">
          <h2 className="text-3xl font-semibold tracking-tight">Set up in three steps</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="bg-neutral-950 p-8">
                <span className="text-5xl text-neutral-600">{i + 1}</span>
                <h3 className="mt-8 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-neutral-400">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="mx-auto mt-28 max-w-3xl scroll-mt-20 px-6">
          <h2 className="mb-6 text-3xl font-semibold tracking-tight">Questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-white/10 py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-4 font-normal">
                {q}
                <span className="text-neutral-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-neutral-400">{a}</p>
            </details>
          ))}
        </section>

        <section className="mx-auto mt-28 max-w-6xl px-6">
          <div className="rounded-[2.5rem] bg-white px-6 py-16 text-center text-black">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Be first to try it</h2>
            <p className="mb-8 mt-3 text-neutral-600">Download the Android app package.</p>
            <a href={APK_DOWNLOAD} download="Proxy and vpn controller.apk" className={`${CTA} bg-black text-white`}>Download early access APK</a>
          </div>
        </section>
      </main>
      )}

      <footer className="mx-auto flex max-w-6xl flex-wrap gap-6 px-6 py-12 text-sm text-neutral-500">
        <a href="https://proxyhunks.xyz/privacy">Privacy policy</a>
        <a href="https://proxyhunks.xyz/terms">Terms of use</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </footer>
    </div>
  );
}
