import { useEffect, useState } from 'react';
import Art from './Art';
import Flow from './Flow';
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
  ['Do I need my own proxy?', 'Yes. Add one by hand or import the proxies on your provider account.'],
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

const go = e => {
  const a = e.target.closest('a');
  if (!a || a.hasAttribute('download') || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const href = a.getAttribute('href');
  if (!href?.startsWith('/')) return;
  e.preventDefault();
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.activeElement?.blur();
};

const LINE = 'relative py-1 transition hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:after:scale-x-100';

function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'));
  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle('light', next);
    try { localStorage.setItem('theme', next ? 'light' : 'dark'); } catch { /* storage blocked */ }
    setLight(next);
  };
  return (
    <button onClick={toggle} className="rounded-full border border-white/20 px-3 py-1 text-xs hover:bg-white hover:text-black">
      {light ? 'Dark' : 'Light'}
    </button>
  );
}

function Nav({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="/" className="font-semibold">Proxy and VPN</a>
        <div className="hidden gap-8 text-sm text-neutral-400 md:flex">
          {Object.entries(MENU).map(([group, keys]) => (
            <div key={group} className="group relative py-2">
              <button className={LINE}>{group}</button>
              <div className="invisible absolute right-0 top-full w-64 translate-y-3 rounded-2xl border border-white/10 bg-neutral-950 p-2 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {keys.map(k => <a key={k} href={`/${k}`} className="block rounded-xl px-4 py-2.5 transition-all hover:bg-white hover:pl-6 hover:text-black">{PAGES[k].title}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
        <ThemeToggle />
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="space-y-1.5 p-2 md:hidden">
          <span className={`block h-0.5 w-6 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
        </div>
      </nav>
      {open && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-white/10 px-6 py-3 md:hidden">
          <Groups />
        </div>
      )}
    </header>
  );
}

function Groups() {
  return Object.entries(MENU).map(([group, keys]) => (
    <details key={group} className="group border-b border-white/10 py-3">
      <summary className="flex cursor-pointer list-none justify-between">{group}<span className="transition group-open:rotate-45">+</span></summary>
      {keys.map(k => <a key={k} href={`/${k}`} className="block py-2 pl-4 text-neutral-400 hover:text-white">{PAGES[k].title}</a>)}
    </details>
  ));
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
      {page.title !== 'Sitemap' && <Flow />}
      {page.items.map(x => (
        <article key={x.h} className="reveal grid gap-2 border-t border-white/10 py-8 md:grid-cols-[1fr_2fr]">
          <h2 className="text-xl font-semibold">{x.h}</h2>
          <div className="min-w-0 space-y-4 leading-relaxed text-neutral-400">
            <p>{x.t}</p>
            {x.e && (
              <div className="rounded-2xl border border-white/10 bg-neutral-950 p-5">
                <h3 className="mb-2 font-semibold text-white">Example</h3>
                <p>{x.e}</p>
              </div>
            )}
            {x.c && <pre className="overflow-x-auto rounded-2xl bg-neutral-900 p-5 text-sm text-neutral-200"><code>{x.c}</code></pre>}
          </div>
        </article>
      ))}
      {page.title === 'Sitemap' && (
        <div className="grid gap-8 border-t border-white/10 py-8 sm:grid-cols-3">
          {Object.values(MENU).flat().map(k => <a key={k} href={`/${k}`} className="text-neutral-400 hover:text-white">{PAGES[k].title}</a>)}
        </div>
      )}
    </main>
  );
}

const TOUR = [
  ['home', 'One tap to connect', 'The dial lights up and shows your exit IP.'],
  ['profiles', 'Keep your servers together', 'Search, favourite and check latency.'],
  ['api', 'Import with a key', 'Bring in every proxy on your account at once.'],
];

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  useEffect(() => {
    const change = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', change);
    return () => window.removeEventListener('popstate', change);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [route]);
  const page = PAGES[route.replace(/^\/|\/$/g, '')];
  useEffect(() => {
    document.title = page ? `${page.title} | Proxy and VPN Controller` : 'Proxy and VPN Controller';
  }, [page]);
  return (
    <div onClick={go} className="overflow-x-hidden font-light">
      <div aria-hidden="true" className="progress" />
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
            <a key={k} href={`/${k}`} className="reveal flex flex-col items-center text-center">
              <Art name={PAGES[k].art} />
              <h3 className="mt-6 text-xl font-semibold">{PAGES[k].title}</h3>
              <p className="mt-2 text-neutral-400">{PAGES[k].lead}</p>
            </a>
          ))}
        </section>

        <section className="mx-auto mt-28 max-w-4xl px-6">
          <h2 className="reveal text-3xl font-semibold tracking-tight">Follow a request</h2>
          <p className="reveal mt-3 text-neutral-400">Your phone sends traffic to the proxy you chose, and the website sees the proxy’s address. The proxy does not add encryption, so keep using HTTPS.</p>
          <Flow />
          <div className="reveal overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead><tr className="border-b border-white/20">{['Type', 'Address changes', 'Typical cost', 'Suits'].map(h => <th key={h} className="py-3 font-semibold">{h}</th>)}</tr></thead>
              <tbody className="text-neutral-400">
                {[['Residential', 'Rotating or sticky', 'Per gigabyte', 'Location checks'], ['Static residential', 'Stays fixed', 'Per address', 'Allow lists'], ['Mobile', 'Can change, often shared', 'Usually highest', 'Carrier testing']].map(r => (
                  <tr key={r[0]} className="border-b border-white/10">{r.map(c => <td key={c} className="py-3 pr-4">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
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

      <footer className="mt-24 border-t border-white/10 bg-neutral-950">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-6 py-12 text-sm font-normal sm:grid-cols-3 lg:grid-cols-6">
          {[
            ...Object.entries(MENU).map(([g, keys]) => [g, keys.map(k => [PAGES[k].title, `/${k}`])]),
            ['Company', [['Privacy policy', 'https://proxyhunks.xyz/privacy'], ['Terms of use', 'https://proxyhunks.xyz/terms'], ['Email us', `mailto:${EMAIL}`]]],
          ].map(([heading, items]) => (
            <div key={heading}>
              <h2 className="mb-5 font-mono text-xs uppercase tracking-widest text-neutral-500">{heading}</h2>
              <ul className="space-y-3">
                {items.map(([label, href]) => (
                  <li key={href}><a href={href} className="text-neutral-400 transition-colors hover:text-white">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
